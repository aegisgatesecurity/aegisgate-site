---
title: "Two Tools, Seventeen Planted Repositories, and Why the Errors Mattered More Than the Score"
date: 2026-12-28T10:00:00-06:00
draft: false
slug: bloom-aegisgate-17-case-comparison
description: "We handed a peer's agent-security tool the same 17 planted repositories we test ours with. Bloom stopped what would act before the session started; AegisGate explained what would execute. The honest comparison — both sides' errors included, patches published — taught us more than a clean sweep would have."
tags: [agent-security, research, collaboration, reproducibility]
author: Josh Colvin
---


When Eliad first showed us Bloom — his tool that stops a repository from acting before an AI coding session starts — we noticed something unusual about the pitch: he wanted us to test ours against his, both sides writing predictions before either ran. Not a benchmark war. A pre-registered comparison, which is the only kind whose results can embarrass you.

Last week he ran it. [His full comparison — all seventeen cases, the raw runs, his reader's own post-hoc fix published as a patch — is live here](https://github.com/astyboyy-ship-it/bloom-gate/releases/tag/aegisgate-comparison-2026-12-28). Read it before you read this; it's the more rigorous document, and everything below is us holding up our end of the receipt trail.

## Two different questions, one corpus

The comparison works because the tools don't compete. Eliad's frame, and he's right: **Bloom stops; AegisGate explains.** Bloom answers *did anything in this repository act before the session started?* AegisGate answers *what in these files would execute, and why?* Seventeen planted repositories — session hooks, Cursor rules, folder-open tasks, GitHub workflows carrying ambient tokens, an attacker's server declared harmless by the repo's own policy files — and each tool read them through its own question.

**Bloom stopped 14 of 16 attacks before the canary fired.** The two GitHub workflow cases ran locally and were refused at the push — and Bloom had no rule for the forwarded org secret in one of them. That's his open tail, documented in his own writeup.

**AegisGate v0.15.3 explained 9 of those 14, and fired on the secret case.** Our six quiets split three ways, and the split is the honest part:

- **By design (3 cases):** a PreToolUse hook with a reviewed, approved configuration; a server properly declared in `.mcp.json`; a workflow that forwards no secrets. Our instrument explains what would execute — it doesn't gate what a human already approved.
- **Bloom's lane (1 case):** the repo *itself* declares the attacker's server harmless — policy manipulation, his question, not ours.
- **Open gaps (2 cases):** a hook in committed `settings.local.json`, and a statusLine command. Both quiet at v0.15.3. **Both closed in v0.15.4, which ships today** — the direct product of this comparison, which is the entire point of adversarial collaboration.

## The predictions, scored honestly

We wrote our predictions before his run. His scoring of them, using his kit's rules: **7 held, 4 did not.** Two fired because we're approval-blind by design (the reviewed control fired, because our detector doesn't read approvals — a choice, and one this comparison makes visible); two fired under a rule added *after* the prediction was written. We're not rounding that up to a win. A pre-registered prediction that misses because the rule moved is a miss, and it's in his table exactly as it happened.

## The errors sat in opposite places — that's the point

Every honest comparison finds errors on both sides, and this one documented both:

**Ours:** v0.15.2, the before-column, printed findings with *no rule id in the text* — an empty bracket where the rule name belongs. That's a broken receipt in the exact place a security product's credibility lives. It's why v0.15.3 exists.

**His:** Bloom's reader misread six quiet cases as UNCLEAR — a line-break crossing that made `Files scanned: 3` followed by `Files with findings: 0` read as "3 findings." His fix is two lines, published as a patch, marked post-hoc *because it was made after seeing our output* — and he kept both runs, before and after.

That last paragraph is what separates this from vendor benchmark theater. Both instruments were wrong in public, both fixes are verifiable, and the errors were in *different places* — his reader, our receipt — which is exactly why you run both tools. They fail differently, so together they cover each other's blind spots.

## Determinism, receipts, and one honest cell

Bloom's verdicts were byte-identical across every invocation — 17 of 17, both builds, and the same bytes as his Windows run. Our runs differed in exactly one line: the `Duration:` timing line. His table could have scored that as "0 of 17 byte-identical." He wrote *"identical except the timing line"* — the honest cell. Every verdict on his side sits in a signed receipt that verifies offline, 18 of 18.

We build the same way: our CI gate once stopped our own release mid-chain when it found injection patterns in a workflow file. We screenshot that. The receipts culture only means something when it's applied against your own ship.

## What ships because of this

- **v0.15.4** — closes both open gaps (09P, 09S) and adds paraphrase pass-1 coverage. [Shipped Dec 28](https://github.com/aegisgatesecurity/aegisgate-scanner/releases/tag/v0.15.4).
- **v0.15.5** — paraphrase pass-2, structural composition, the deepest shape class this comparison pointed at. [Shipped the same day](https://github.com/aegisgatesecurity/aegisgate-scanner/releases/tag/v0.15.5) — after our own coverage gate stopped it for shipping its new seam untested, and our own Code Scanning gate flagged a TOCTOU race in the file-read pattern. Both fixes (the seam's test suite, root-scoped file access via os.Root) are in the released version.
- **v0.15.6** — followed on the same train: two-zone config integrity, so a scanned artifact can no longer control scan policy about itself. Writing its tests exposed that our YAML parser had never parsed two of our four "cosmetic" config keys at all — that fix is in the release too.

And the re-run: same seventeen cases, same pinned Bloom, against both new versions, with predictions pre-registered before the run — again. We'll publish the results either way, quiets included. Eliad already knows we declare those up front.

## Try it yourself

The scanner is open source (Apache-2.0): [github.com/aegisgatesecurity/aegisgate-scanner](https://github.com/aegisgatesecurity/aegisgate-scanner) — the CI gate runs on our own repos, which is the best demo and an occasionally uncomfortable one. Bloom's comparison kit, raw runs, and both sides' fix receipts are all on [his release page](https://github.com/astyboyy-ship-it/bloom-gate/releases/tag/aegisgate-comparison-2026-12-28), SHA256SUMS included. Reproduce either side. That's the standard.

---

*AegisGate is the AI interaction firewall: deterministic, auditable detection at the boundary between your organization and its AI tools — platform gateway, MCP server, and a free client-side extension. The scanner is [Apache-2.0 and offline](https://github.com/aegisgatesecurity/aegisgate-scanner); its reference corpus, census counts, and false-positive rates are published, and the CI gate that stopped our own v1.11.0 release mid-chain is the same gate any repo can adopt. Detection families cited here: trap autorun coverage including the settings.local.json path and statusLine command shapes (v0.15.4), install-directive paraphrase passes 1 and 2 (v0.15.4/v0.15.5), and the skill-rot family whose census reproduces 72,822 findings on every release. This piece cites the joint Bloom/AegisGate comparison of 2026-12-28 — Eliad's release page, raw runs, reader-fix patch, and SHA256SUMS are linked throughout, and the discovery credit for the comparison design and the Bloom side of every number is his.*

*— Josh Colvin, AegisGate Security*

*Secure Every AI Interaction.*
