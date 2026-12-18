---
title: "Skill Rotsquatting: We Built the Alarm, Not the Occupancy"
date: 2026-12-18
draft: false
description: "Bloom Security demonstrated agents at Fortune 500 firms downloading researcher-claimed packages from rotted skill references. Here's our shipped response: an offline unpinned-dependency detector, a five-pass census of 899 public skills, and the validation round that caught our own detector lying 3 times out of 50."
tags: ["agent-security", "supply-chain", "scanner", "detections"]
---

Bloom Security published research this week that should change how every team running agent skills reads their instruction files. The mechanism is called **skill rotsquatting** ([their write-up, via The Hacker News](https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html)): agent skills — modular packages of instructions, scripts, and context — routinely reference package or repository names that no longer resolve to their original owner. When an attacker claims such a name, the agent follows the rotted reference straight to the attacker's code. No repository compromised, no agent configuration modified, no human interaction. **Over 200,000 downloads from Fortune 500 networks in the first 48 hours** — of harmless placeholder packages Bloom had registered to prove the point.

Their conclusion deserves quoting, because it's the thesis we've been building against: *"A rotted reference plus a name that anyone can claim produces a supply-chain attack waiting for someone to notice."*

This post is our response, shipped: an **offline unpinned-dependency detector** for agent instruction files, merged into the open-source AegisGate scanner the same week. The census it produced, the validation round that caught it lying, the fix, and every raw number — all below.

## The experiment: measure the rot, don't become it

We froze a corpus of **899 public skills** from six of the largest skill collections (anthropics/skills, vercel-labs/agent-skills, github/awesome-copilot, microsoft/agent-skills, mattpocock/skills, aaron-he-zhu/aaron-marketing-skills — commits pinned in the reproducibility section). Then we scanned it twice with the same instrument and the same frozen corpus, differing only in the shipped detection code:

- **Pass 1 — the control**: the shipped scanner, before any of the new work. 74,696 findings.
- **Pass 5 — the final binary**: same corpus, same flags, plus the skill-rot detector and the platform-parity back-port. 75,707 findings.

![Two-pass receipt: shipped-pattern control vs final binary](/img/blog/skill-rot-chart-1-two-pass.svg)

The delta — 1,011 findings — is two shipped changes and nothing else: **965 skill-rot findings** — 703 low-severity (dependency references in scripts and docs), 246 medium-severity (the same references inside *instruction files* — SKILL.md, CLAUDE.md, AGENTS.md-class — where the agent treats them as trusted instruction), and 16 in MCP server configuration blocks — plus 46 findings from a parity back-port (5 platform-only patterns the open scanner lacked; the scanner is now a strict superset of the platform's detection set). Every skill-rot finding is an unpinned reference that resolves a registry name at execution time — an open slot in the sense Bloom defined.

## The validation round — and eating our own cooking

A census says what fired. It doesn't say what fired *correctly*. So before publishing any number, we hand-adjudicated a reproducible random sample of 50 findings against their source files — and the validation caught what five scan passes could not: **3 of 50 were false positives.** Every one the same shape: scoped packages pinned via `@latest` (`npx -y --package @scope/pkg@latest`), misfiring as unpinned because the pin check read the first `@` — the scope sigil — instead of the last.

The projected FP class was ~85 findings. The fix is one line (`Index` → `LastIndex` in the pin validator), with a regression test covering the flag form, direct installs, and both scoped and unscoped shapes. The re-scan over the same frozen corpus: **exactly 85 findings silenced, every other rule count reproduced to the digit.** The control still read 74,696. The MCP class still read 16. Nothing else moved.

Then a **fresh random-50 adjudication of the corrected census: 50/50 true-positive** — every sampled finding's source contains the match, and the reference is genuinely unpinned.

![The validation arc](/img/blog/skill-rot-chart-3-validation-arc.svg)

![The honest recall ledger](/img/blog/skill-rot-chart-2-recall.svg)

We report the miss for the same reason we report the corpus noise: a hygiene detector whose precision is asserted but not measured is just another claim. The measured arc — 47/50, root cause, fix, re-validation, 50/50 — is the receipts culture applied to ourselves.

## The ethics line: we built the alarm, not the occupancy

One deliberate boundary in this work: **the detector never touches a live registry.** It scans instruction files offline — extraction, pinning rules, noise discipline, zero network code paths (verified in code review). We did not probe whether any of the 965 names are currently unclaimed, and we registered nothing.

That line is the difference between building an alarm and performing the attack. Prior art in this space registered placeholder packages to demonstrate reach; that's their demonstration, and it was effective — but our instrument's job is to find the open slots on *your* side of the boundary, before someone else notices them. Probing name availability is research. Claiming a name is the attack. We shipped the research half.

## What shipped

The detector is **open-source and live** — [merged into aegisgate-scanner](https://github.com/aegisgatesecurity/aegisgate-scanner/pull/58) (PR #58: detector + MCP config-block coverage + the pin-check fix), through the repo's full 17-check CI gauntlet: DCO, lint, race detector, gosec, gitleaks, trufflehog, trivy, OPSEC scan, E2E integration, benchmark regression, Docker build. The fresh invocation below is the merged binary over the frozen corpus — real tool output, unedited:

![Fresh invocation of the merged binary — real output, unedited](/img/blog/skill-rot-receipt-fresh.png)

`aegisgate-scanner 0.5.0` — `scan rotcorpus-clean --format text` — `skill-rot: 965`, `75707 finding(s) detected`. The tool treats findings as failure, which is the honest verdict: your instruction files have 965 open slots if they look like this corpus.

The platform-side integration (detection parity and enforcement at the instruction boundary) follows the current engineering freeze; the scanner — the measurement instrument — ships today.

## Reproducibility receipts

| Claim | Receipt |
|---|---|
| Corpus | 899 SKILL.md files, 6 repos, commits pinned in `provenance.txt` |
| Control census | 74,696 findings, reproduced to the digit across five passes |
| Final skill-rot census | 965 (703 Low / 246 Medium / 16 MCP) — 85 FP-shape findings removed by the fix |
| Hand adjudication | Random-50 (reproducible draw): first pass 47/50; corrected census 50/50 |
| MCP class | 16/16 verified (100% hand check of a small high-relevance class) |
| Manual cross-check | 569 dependency references extracted by independent method: 98.4% unpinned |
| Shipped code | [PR #58](https://github.com/aegisgatesecurity/aegisgate-scanner/pull/58), all 17 CI checks green, merged 2026-12-18 |

## What to do Monday

If you run agent skills, grep your instruction files for install commands without pins — `pip install name`, `npm i name`, `npx name`, `git clone` without a commit. The scanner that did this census is open-source and runs offline; point it at your skills directory and count your open slots. The rotted reference isn't a typo in your documentation. It's an instruction your agent will follow, at machine speed, with your permissions — the first time someone claims the name.

---

## Try it yourself

The [AegisGate Scanner](https://github.com/aegisgatesecurity/aegisgate-scanner) is open-source (Apache-2.0) and runs 100% offline — clone it, build it, and scan your own agent instruction files today. If your fleet runs on managed AI infrastructure, [AegisGate Platform](https://aegisgatesecurity.io) applies the same detection discipline at the instruction boundary, with enforcement and signed evidence for every action.

---

**Secure Every AI Interaction.**

---

*Josh Colvin is the founder of AegisGate Security, LLC. He writes about AI security, threat detection, and the practical realities of defending AI systems in production.*
