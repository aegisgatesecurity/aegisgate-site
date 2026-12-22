---
title: "You Cannot Audit What You Cannot Reproduce: What Deterministic AI Security Means for the People Downstream"
date: 2026-12-22T06:00:00-06:00
draft: false
slug: you-cannot-audit-what-you-cannot-reproduce
description: "Five intelligence agencies just endorsed deterministic, rules-based controls for AI agents. We learned that lesson the hard way — by withdrawing our own machine-learning detection layer. A practitioner's case for reproducibility, written for the SOC analyst who lives downstream of every detection decision."
tags: [ai-security, soc, detection-engineering, llm, determinism]
author: Josh Colvin
image: "/img/blog/sme-visual-census.png"
---

![Two consecutive scans of the pinned corpus — same input, same output, to the digit.](/img/blog/sme-visual-census.png)

Last week, the Australian Cyber Security Centre — together with CISA, the NSA, and the cyber security centres of Canada, New Zealand, and the UK — updated their joint guidance on [Careful Adoption of Agentic AI Services](https://www.cyber.gov.au/publication/careful-adoption-of-agentic-ai-services). Buried in the best-practices section is the sentence I've been waiting three years for someone else to write:

> "Ensure approval boundaries are enforced by the harness or surrounding infrastructure, not by model judgement alone. Security-critical actions should be governed by deterministic, rules-based controls whenever possible."

Five agencies. In print. Determinism is not a compromise against smarter models — it's the requirement. I want to explain why we learned this the expensive way, and what it means for the person this guidance actually lands on: the analyst downstream.

## We shipped ML detection. Then we killed it.

Early on, AegisGate had a machine-learning detection layer. It benchmarked well — and benchmarks are seductive, because they measure the moment of detection and not the year after it. We withdrew it, and [documented the withdrawal](https://github.com/aegisgatesecurity/aegisgate-scanner/blob/main/docs/ML-WITHDRAWN.md) rather than quietly deleting it, for one reason the benchmarks never captured:

**The same input has to produce the same verdict every time — or your detection isn't a control, it's a coin flip with good marketing.**

If your scanner flags a finding today and clears it tomorrow on byte-identical input, every downstream artifact corrupts: your baseline is fiction, your trend lines are noise, your diff between scans is meaningless, and your compliance evidence — "the system blocked this" — is unswearable. A SOC analyst who has run IDS platforms through a version upgrade knows this pain by name: the rule update that changed firing behavior silently, the tuning that evaporated. Now imagine that variance *inside the detection engine itself*, changing not per release but per run. That's what probabilistic detection at the boundary buys you.

## The census discipline

So we rebuilt detection as deterministic, offline, rules-based scanning — and then had to prove it. The instrument is what we call the **census**: a pinned reference corpus of 899 real-world AI agent skills, scanned end-to-end, whose total finding count must reproduce to the digit. Not approximately. **72,822 findings, byte-identical, every run.**

*Two consecutive full scans of the pinned corpus — same input, same output, to the digit. The property every downstream artifact depends on.*

That number is a contract. Every new detection rule ships only after a census proves the entire corpus still reproduces, with nothing changed except the declared delta. It's the same instinct as a SOC team that never lets a rule into production without a before-and-after capture — except we made the before-and-after mechanical, and we made it the *whole corpus*, every release.

## The dog-food receipts

Two events this quarter made the discipline earn its keep, and both times the honesty was the point.

**Our own post failed our own gate.** When we published our analysis of the [skills.sh fake-skill infostealer campaign](https://aegisgatesecurity.io/blog/skills-sh-fake-skill-flood-install-autorun/), our site's self-scan gate — running our own scanner against our own content — flagged the post's footer. The trigger was, beautifully, the phrase *"...and false-positive counts are published"*: our boolean-injection rule matched the words `AND FALSE` inside "and false-positive." A false positive on the phrase "false-positive," committed by a scanner whose whole pitch is false-positive discipline. The gate did its job: the publish failed until we adjudicated the finding by hand, recorded the reason in the baseline, and then shipped a precision fix that removed the entire class — with the census proving the fix cost zero coverage. The quiet part matters: a deterministic scanner failed deterministically, which is why we could fix it deterministically, and why we can tell you exactly when it will never happen again.

**The campaign itself.** When JFrog published the skills.sh analysis, we ran the campaign's exact SKILL.md shape through our scanner *before writing anything*. It didn't fire. We published that fact in the first paragraph of the response, then built the missing rule the same day. The coverage gap was real, and saying so was only credible because our numbers were reproducible — a vendor with a probabilistic engine can't even establish a coverage gap honestly, because a non-firing might be a coin flip.

## What the five-eyes doctrine means downstream

![The joint five-eyes guidance, quoted.](/img/blog/sme-visual-fivereyes.png)

The guidance's recommendation reads as architecture, but it's really an analyst-protection rule. Consider what each detection paradigm costs the person at the console:

- **A probabilistic verdict** ("87% confidence this is injection") gives the analyst a decision they must re-litigate every time. It can't be baselined, so every alert is novel; it can't be trended, so the week-over-week report is unverifiable; and when leadership asks "why did this fire Tuesday and not Wednesday," the honest answer is "the model felt differently." That answer ends careers — not the analyst's.
- **A deterministic verdict** is a control with provenance: same input, same rule, same result, with a written reason you can cite. It can be baselined, so drift is *detectable*. It can be diffed, so a change means something. When the analyst says "this finding is new since Tuesday," that statement is evidence, not an impression — because the scanner that produced it would have produced the same finding on any machine, on any day, offline.

![What each verdict costs the analyst downstream.](/img/blog/sme-visual-soc-tradeoff.png)

The five-eyes authors understand something SOC teams have known since the first IDS tuning session: the operational value of a detection isn't its peak accuracy, it's whether its behavior can be depended on by the people who inherit it. Determinism is how you make a security decision depend-on-able.

## The compliance payoff — determinism is what makes evidence possible

There is a second constituency the five-eyes authors are protecting, and it isn't only the analyst: it's the auditor. A probabilistic finding cannot serve as a control artifact — "the model was 87% confident this was blocked" is not evidence in any governance framework on earth. A deterministic finding *can*, because it is reproducible testimony: same input, same rule, same verdict, with the rule's identity recorded.

![Deterministic finding, audit-chain anchor, signed evidence package — and the same pattern in the identity lane.](/img/blog/sme-visual-evidence.png)

This is why our compliance engine maps 31 security and AI governance frameworks — from OWASP's LLM Top 10 and MITRE ATLAS at the community tier through ISO 42001, the EU AI Act, NIST AI RMF, and NERC CIP at professional, to FedRAMP and CMMC at enterprise — across 2,043 controls, 71.3% checked automatically. The automation methods matter here: control-state verification, audit-trail evidence, and detection-engine state all reduce to one question — "can the system show, reproducibly, that the control operated?" Only deterministic detection can answer yes. The output is a signed evidence package the auditor verifies offline, with the detection state anchored to the same census discipline described above. Determinism is the property that lets compliance stop being screenshots and start being arithmetic.

The identity lane shows the same pattern in miniature. The emerging agent-trust standards — [ATTP](https://datatracker.ietf.org/doc/draft-sharif-attp-industrial-control-systems/), an IETF individual draft (Sharif) for agent credential passports with CA-signed identity, trust levels, nonce and timestamp windows, and revocation — are built entirely on deterministic verification chains: decode, verify signature, check trust level, check window. No confidence scores anywhere in the chain, by design. When we shipped detection for that lane (passport leakage into prompts, override forgery, revocation bypass), the family sat on the same foundation: structural, offline, reproducible. The standards-track work and our detection work agree because they're both answering to the same auditor.

## The freeze-era proof

Right now our platform is running a 14-day publication soak: a 25-client fleet replaying deterministic attack bands nightly against a fixed benign corpus, with one redline — zero benign false-positive blocks. Mid-window, the attack-band attribution is reproducing to the digit at the persona level, day over day. We can state that as a claim *because* we can compute it as an arithmetic fact. That's the whole difference between the two worlds, compressed: one of them lets you promise.

The honest limits are part of the position, so let's name them. Deterministic rules have a coverage frontier — they match structure, not meaning, and a genuinely novel attack shape will pass them quietly. The research literature maps that frontier honestly: multi-turn semantic attacks ([STAC, arXiv 2509.25624](https://arxiv.org/abs/2509.25624)) and post-hoc logging exfiltration ([Log-To-Leak, arXiv 2610.36108](https://arxiv.org/abs/2610.36108)) are shapes a static, single-pass layer deliberately does not claim — that work belongs to platform runtime instrumentation, and saying so is part of the position. The skills.sh campaign proved the frontier is real in the most concrete way: our scanner passed the campaign's shape, unassisted, until we closed that gap the day we found it ([MCPXkit, arXiv 2508.12538](https://arxiv.org/abs/2508.12538) maps the adjacent tool-description attack class). Determinism doesn't make you omniscient. It makes you *accountable* — your gaps are enumerable, your history is replayable, and your claims are checkable. For the people downstream, that's the difference between working a security program and curating one's doubts.

You cannot audit what you cannot reproduce. Five agencies just agreed.

---

*AegisGate is the AI interaction firewall: deterministic, auditable detection at the boundary between your organization and its AI tools — platform gateway, MCP server, and a free client-side extension. The scanner is [Apache-2.0 and offline](https://github.com/aegisgatesecurity/aegisgate-scanner); its reference corpus, census counts, and false-positive rates are published. Detection families cited here: skill-rot and instruction-file lineage (v0.9.2–v0.15.0), boolean-injection measurement boundary (v0.15.1), and the ATTP agent-credential family (v0.10.0), with the census reproducing 72,822 findings on every release. Compliance mappings and signed evidence packages ship in the platform (31 frameworks, 2,043 controls). This piece cites the joint ASD/CISA/NSA guidance of 2026-12-11, the ATTP IETF individual draft, and JFrog's public research on the skills.sh campaign.*

*— Josh Colvin, AegisGate Security*
