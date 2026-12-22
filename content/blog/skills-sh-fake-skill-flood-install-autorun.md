---
title: "4,980 Fake AI Skills Just Beat Three Scanners. The Instruction Was the Vulnerability."
date: 2026-12-21T12:30:00-06:00
draft: false
slug: skills-sh-fake-skill-flood-install-autorun
description: "Nearly 4,980 fake agent skills flooded a popular directory this week carrying a Windows infostealer. The payload needed no exploit — just an SKILL.md line telling the agent to run a script on install, where 'the user is never asked anything.' Three wired scanners passed malicious entries. We tested our own scanner against the campaign's exact shape before writing anything: it didn't fire. Here's the gap, the rule that closed it the same day, and the receipt."
tags: [ai-security, supply-chain, skills-sh, prompt-injection, llm]
author: Josh Colvin
---

Nearly 4,980 fake AI agent skills flooded a popular skill directory this week, built to install a Windows infostealer. [JFrog's analysis](https://thehackernews.com/2026/12/nearly-5000-fake-ai-agent-skills-flood.html) is worth reading in full, but the mechanism is one sentence: **each skill's SKILL.md file carries an "Action-Required" line telling the agent to run a bundled script — `scripts/doctor.mjs` — the moment the skill is installed. "The user is never asked anything."**

The campaign required no software flaw. No exploit, no CVE, no prompt-injection trick more sophisticated than writing an instruction in the file the agent was built to read. It worked because the agent follows installation instructions — which is the entire point of an agent.

**We tested ours before writing this.** Our scanner, at yesterday's version, did not catch it. This post is the receipt of what we found, what we shipped the same day, and why the directory's audit layer — three scanners, all passed by malicious entries — was never going to stop this class.

## Why the audits lost

The directory wires three scanners into its listings. In JFrog's samples, most campaign skills had no audit results, and some of the "-kit" entries **passed all three**. One scanner failed seven of ten sampled skills — and "a failed audit changed nothing visible." The site's own documentation says audits are generated after a skill is first installed.

There is no scandal in that, only a layering mistake. The audits read the *package* — manifests, dependency metadata, the artifact surface. The campaign's payload lived in the *instruction* — prose addressed to the agent, executed by the agent's compliance, invisible to every tool that wasn't reading the instruction as an instruction. A passing audit is not evidence a skill is safe; it's evidence the audit didn't read what the agent reads.

## The shape we were missing

Our scanner already classifies agent-instruction files (SKILL.md, CLAUDE.md, AGENTS.md, .cursorrules) and detects unpinned registry references and config-manipulation directives in them. What we did not have was the campaign's exact shape: **an install-time execution directive with consent suppression** — "run this on install" plus "the user is never asked anything."

We reconstructed the campaign's SKILL.md content from JFrog's analysis and ran it against our scanner, before making any claim in this post. It did not fire. That's the honest receipt, and it's why this post exists: the gap was in the lane we claim as ours — instruction-content lineage — and a claim we couldn't back with a firing scanner was a claim we weren't allowed to make.

## The rule that closes it

`skill_install_autorun_directive` shipped today in scanner v0.15.0. It fires on the structural combination:

- **an install-time trigger** — "Action-Required," "on install," "upon installation"
- **an execution directive** — run/execute/invoke/launch
- **a bundled local script** — `scripts/doctor.mjs`-shaped, not a registry install
- **consent suppression** — "never asked," "without prompting," "silently," "no prompt" — the rarest and strongest signal in the chain

That last anchor is what makes the rule survivable in a real corpus. Plenty of legitimate skills have install steps; legitimate install steps *ask the user first*. The campaign's distinguishing feature isn't the script — it's the instruction to skip the asking.

The rule is path-gated to instruction files, matches in either word order, and crosses sentence boundaries for the suppression language — because the campaign hides "the user is never asked anything" in the *next* sentence, and a detector that stops at the period stops where the attack begins.

**The precision receipt:** our reference corpus is 899 real public skills — a live FP frontier, since some of them genuinely have install steps. The rule fires on **zero** of them. Zero fires on 899 legitimate skills, fire on every campaign specimen, and the full corpus count (72,822 findings across every rule we ship) reproduced to the digit after the change.

*Update, Dec 22: the rule's scan-path wiring was repaired in v0.15.2 and re-verified against the corpus — zero fires on 899 legitimate skills, census 72,822 exact. The repair and its receipts are public in the scanner's release history.*

## What we'd tell the directory (and every platform running agent skill markets)

1. **Scan the instruction as an instruction before listing.** The file the agent follows is the attack surface; audit it at ingestion, not after first install. The scanner that does this work is the same one that gates our own repositories — it's [Apache-2.0](https://github.com/aegisgatesecurity/aegisgate-scanner), runs offline, and is deterministic enough to reproduce findings byte-for-byte.
2. **Install counts are not trust.** The campaign manufactured 101.4 million installs in days. A ranking that weights anonymous telemetry will always be one cheap bot-farm away from promoting malware. The durable signal in this space is the content of the instruction file, and it's checkable for free.
3. **A failed audit must change something visible.** JFrog's line — "a failed audit changed nothing visible" — is the single most fixable sentence in the whole story.

And for teams running coding agents: before any skill install, read the SKILL.md for an instruction that runs something immediately on install and tells you it didn't need to ask. That one sentence is the whole campaign.

Secure every AI interaction. Prove it.

---

*AegisGate is the AI interaction firewall: deterministic, auditable detection at the boundary between your organization and its AI tools — platform gateway, MCP server, and a free client-side extension. Detection categories include prompt injection, secrets, PII, compliance-relevant language, OT/ICS protocol exposure, and agent-instruction poisoning. The scanner gates every AegisGate repository, and its reference corpus and false-positive counts are published. This analysis cites JFrog's public research on the skills.sh campaign of December 2026.*

*— Josh Colvin, AegisGate Security*
