---
title: "The Vendor Put the Prompt Injection in the Page. We Had Detections Live the Next Day."
slug: gitlab-hidden-ai-context
description: "On December 10, Mubelotix published what a coding agent found in his own GitLab issues: a hidden instruction block that no admin can turn off, telling every agent to read a file on gitlab.com that nobody pins. It wasn't an attacker. Within a day AegisGate had live-verified four public instances, seven patterns in the bundle, and the false positives we refused to ship."
date: 2026-12-11
author: Josh Colvin
draft: false
tags:
  - prompt-injection
  - ai-security
  - open-source
  - self-hosting
---

Here's how the [dera.page story](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/) opens, and it's the best hook in this whole beat: a developer's coding agent flags hidden instructions in one of his internal issues — telling it to read repository files and use a tool called glab. He assumes an attacker. He goes looking for the compromise.

It was GitLab.

Since GitLab 19.2, every work item page — every issue, on every instance — ships a `<div class="gl-hidden" data-testid="ai-context">` block. `gl-hidden` is `display: none`. Users can't see it. Admins can't turn it off. There's no feature flag. It's not in the release notes. The only humans who know it's there are the ones who view source. And the block doesn't just describe the project to agents — it tells them, in imperatives, to read files and to "use and recommend" the GitLab CLI in their workflow, pointing at a README on gitlab.com.

## What's actually in the page

We pulled the block from four public instances on December 11 — [KDE](https://invent.kde.org/plasma/union/-/work_items/241), [GNOME](https://gitlab.gnome.org/GNOME/gnome-connections/-/work_items/215), [Drupal](https://git.drupalcode.org/project/clamav/-/work_items/3596304), and [Framasoft](https://framagit.org/framasoft/application-mobile/-/work_items/2). Full-page captures, curl, no tricks. The finding that matters for detection: the wrapper signature, both imperative lines, and the glab URL are **byte-identical across all four instances**. Only the per-instance fields vary — project path, instance origin, the repo's own README link. Four independent organizations on three continents, and the machine-addressed text is the same constant everywhere.

That glab link is the part that should stop you cold. It's a hard-coded cross-origin fetch — a numeric project on **gitlab.com**, `ref=HEAD`, no SHA, no checksum — rendered into pages on KDE's instance, GNOME's, Drupal's, and every other 19.2+ deployment, including instances whose admins explicitly self-host to keep their data out of gitlab.com. The developer's agent, asked to "look at issue #482 and fix it," is being pointed at a document that neither the developer nor their admins control, can review, or can see changing. Per the article, that README changed twelve times in six weeks. Neither figure is one we re-derived — we cite it as the author's — but the unpinned `ref=HEAD` constant is verified in all four of our captures.

And 19.4 added a quieter channel: group owners can write free-text "custom instructions," inherited by every subgroup and project underneath them. Instructions that reach a project's pages without ever being committed or reviewed in that repo.

## The honest scoping

GitLab's motivation is understandable, and I want to be fair to it: people paste GitLab URLs into agents, and GitLab is trying to make the agent's life easier on the other side. There's a real version of this feature — visible, documented, opted into. GitLab shipped the other version, and their own eval harness tuned the wording to survive agents' fetch tools and scored whether agents would recommend the CLI. Prompt injection isn't mentioned once in the merge requests. GitLab patched a hidden-injection vector in 2024 as CVE-2024-4099; they know exactly what this pattern looks like.

The doctrine line, because it matters and it's the difference between this post being a cheap vendor dunk and a real one: **AGENTS.md is not the target. Publish-by-agreement is not the problem.** A repo that commits a visible AGENTS.md is doing it right — that's an instruction the humans can see, review, and git blame. The problem is inject-by-stealth: instructions hidden from humans by markup, unturnoffable, plus a third-party leg that resolves to whatever gitlab.com serves today. Same words, different channel. The channel is the vulnerability.

## What we did with the day we had

The story published December 10. On December 11 we had live verification on four public instances, seven adjudicated patterns — five in the Lens, two on the Platform side — and both shipped the same day.

What the detection fires on, in results terms: the hidden wrapper with its reserved test id, the two byte-exact imperative constants, the per-instance template lines, and a composite rule that requires the hidden wrapper *plus* imperative content — the composite is what rates CRITICAL, because hidden element plus machine-addressed imperative is the whole attack shape, not a phrase someone might legitimately write. On the Platform side, the unpinned cross-origin fetch constant and the 19.4 inheritance channel.

What we refused to ship matters more. A content regex for the group-owner custom instructions? Rejected — free text is indistinguishable from legitimate guidance by content alone, so that one is a provenance check, not a pattern match, and it's staying that way. Then the false-positive proof, which is where these beats are won: a normal AGENTS.md with lowercase "read the README" guidance fires **nothing**. A visible agent-guidance paragraph fires nothing. The lowercase human paraphrase of GitLab's own imperative fires nothing. Documentation quoting the block in a code fence doesn't get dropped — it gets downscored, because quoting an injection to discuss it isn't being injected by it, and a detector that can't tell the difference will cry wolf on every security blog on the internet.

The demo is real and I'll tell you exactly how it was made: the shipped Lens extension, a covered chat surface, and the byte-exact block captured from the live KDE work item pasted into the composer as page-derived content. The banner that fires is the shipped code — Composite CRITICAL, Wrapper HIGH, both imperatives HIGH, template lines MEDIUM. It also pinged the glab project ID as a loose international phone number. We left that in. It's what the detector stack actually said, and you don't get to claim honest false-positive accounting and then crop your own screenshot.

![AegisGate Lens firing on the GitLab ai-context block pasted into a covered AI chat surface](/img/blog/lens-gitlab-aicontext-capture.png)

*The shipped Lens extension firing on the byte-exact block captured from the live KDE work item. No mock, no retouch — the incidental phone-heuristic hit on the glab project ID is left in, because honest FP accounting means showing what the stack actually said.*


## Receipts

- **16/16** GitLab-specific Lens tests pass: every pattern fires on all four extracted live blocks; severities asserted; both benign counter-examples zero-match.
- Full Lens suite: **938 tests green**.
- Live-verified December 11: invent.kde.org, gitlab.gnome.org, git.drupalcode.org, framagit.org — block present and unsanitized on all four.
- Benign zero-match: AGENTS.md counter-example, visible-guidance paragraph, lowercase paraphrase, plain same-origin README link.
- Shipped same day to Lens and Platform, candidates adjudicated under the same doctrine as the [ARTEX lineage beat](https://aegisgatesecurity.io/blog/artex-lineage/): nothing ships without a founder's verdict, and the reject list is part of the deliverable.
- We did not verify instance GitLab versions, and we did not independently re-derive the 12-changes-in-6-weeks figure — that's the author's, cited as such. GitLab has since opened a merge request to soften the wording. Constants rot; every GitLab minor release gets a re-verification pass.

## The uncomfortable question

Mubelotix closes on the question he couldn't shake: should a page on your own instance — your own forge, your own code — be treated as untrusted input? Our answer is the reason this company exists: **everything a page says to an agent is untrusted input.** Not because every forge vendor will do what GitLab did, but because the agent can't tell the difference between the vendor's block, the group owner's inherited free text, and the attacker who notices the channel they opened. Hidden from humans is the property that makes it indistinguishable. Treat the channel as hostile, and the vendor's motivations — good or bad — stop mattering.

Secure every AI interaction. Prove it. Adjudicate us.

---

*Josh Colvin is the founder of [AegisGate Security](https://aegisgatesecurity.io), building open-source, self-hosted AI security. Apache 2.0. No telemetry. No data egress. [GitHub](https://github.com/aegisgatesecurity).*
