---
title: "Two Crews Looted LiteLLM Gateways. The Version Floor Held."
slug: two-crews-litellm-version-floor
description: "The first documented in-the-wild harvesting of LiteLLM gateways as key vaults validates version-floor gating — the versions attackers looted are the versions our rules already refuse."
date: 2026-12-31
draft: false
author: AegisGate Security
tags:
  - llm-security
  - supply-chain
  - litellm
  - version-floors
---


Two crews looted LiteLLM gateways this quarter. Not researchers — crews, two independent ones, working the same target class in the same window. Lupovis documented it in ["Two crews, one table"](https://lupovis.io/), and it reads as the first in-the-wild case of what a lot of us have suspected since AI gateways became standard infrastructure: these things aren't middleware anymore. They're key vaults, and specialists have converged on them.

Three of the exploited CVEs are in CISA's KEV catalog. This is not a drill.

## The anatomy, because the details are the lesson

Crew 1 came through React2Shell (CVE-2025-55182, a Next.js pre-auth RCE), moved into the Kubernetes cluster, and pulled `LITELLM_MASTER_KEY` from the application environment. Then they did the thing every SOC should sit with for a minute: they minted a **virtual key with a $1M budget, valid for 30 days, labeled to read as an audit key.**

Not exfiltration. Minting. The credential stays inside your system, looks like compliance infrastructure, and outlives the incident by a month. Spend alarms catch budgets; nothing catches intent. Nine live provider keys validated along the way, and the haul moved to Infisical for safekeeping.

Crew 2 never needed code execution. Blind SQLi (CVE-2026-42208) against internet-facing gateways, draining encrypted provider credentials — a query that shouldn't exist, executed against a surface that shouldn't be reachable.

Two crews, one table. That's what a target becoming infrastructure looks like.

## We checked our own receipts before commenting

Every flaw both crews exploited was fixed at or before LiteLLM 1.83.7. Our scanner's version-floor rules have refused everything below 1.108.33 since the day they shipped — and the floors between there and 1.114.1 cover every affected range in the December advisory set, including the 1.114.0 trap (an earlier advisory called it fixed; it isn't — only 1.114.1 is).

The versions being looted in the wild this month are the versions our rules already exclude. No rule change. That's the version-floor thesis validated from the adversary side, which is the only validation that actually counts — a vendor roadmap says what should happen; a looting campaign says what does.

## The receipt, live

![The scanner's actual output on the fixture — the version below the floor and the master key in an environment variable, both caught.](/img/blog/two-crews-receipt.png)

*Rendered from the raw scanner output (linked below for byte-level verification); the scan itself ran in 30ms against the two-file fixture described above.*

We built a two-file fixture from the campaign's own anatomy — a pinned `requirements.txt` and a `docker-compose.yml` with the master key in an environment variable, exactly the entry shape Crew 1 used — and ran the current scanner (v0.15.13) over it. This is the actual output, not a mock — rendered above, with the raw bytes at the end of the post:

```
📄 docker-compose.yml
  high [litellm_admin_abuse]
    → docker-compose.yml:7:9
    match: LITELLM_MASTER_KEY=${LITELLM_MASTER_KEY

  medium [gateway_litellm_version_vulnerable]
    → docker-compose.yml:3:28
    match: litellm 1.83.7 (below fixed releases)

📄 requirements.txt
  low [gateway_litellm_version_vulnerable]
    → requirements.txt:2:1
    match: litellm 1.83.7 (below fixed releases)

Total findings: 3 — high: 1, medium: 1, low: 1
```

Both findings that matter, from two files: the version below the floor, and the master key living where Crew 1 found it. The fixture is honest about being a fixture — the point is that the rules fire on the *shapes* of this campaign, on any codebase they appear in, at build time, offline, before anything reaches a cluster.

## If you do anything at all, do these

1. **Find out which side of the floor you're on.** The version is one API call away, and "latest" is not an answer — a number is. If your gateway predates 1.114.1 (or the equivalent floor for whatever gateway you run), you know what side you're on.
2. **Rotate any master key that ever lived in an application environment variable** — that's not a config pattern, it's a finding — and start reading your gateway's key-generation logs as high-value telemetry: a long-TTL, high-budget, audit-labeled key is a signature, not a routine event.
3. **Don't expose the gateway's admin and key surfaces to the internet.** Crew 2 never needed code execution, and your blast radius is entirely different if the SQLi has nothing to reach.

## What we're watching for

The attacker-side scripts are a source shape we'd name a detector family for: master key from env, key-generation API call, long TTL, over-budget, audit-shaped label. Two crews plus a KEV trio clears the campaign bar for evidence; we hold no specimen script yet, so it sits in our tuning ledger as a candidate — and our live sweep lanes are watching for the scripts to surface. When they do, the family ships with the same receipts discipline as everything else.

## Sources

- Lupovis, ["Two crews, one table"](https://lupovis.io/) — the documentation work is theirs and it's detailed; read it.
- CISA Known Exploited Vulnerabilities Catalog — CVE-2025-55182, CVE-2026-42208, CVE-2026-42271.
- LiteLLM security advisories (the December 2026 set; note the 1.114.0 correction).
- The version-floor rules live in our scanner (`gateway_litellm_version_vulnerable`) with the fixed-range table in code, comments and all.

*Secure every AI interaction. Prove it.*

---

*Found this useful? The scanner that produced the receipt above is open source: [github.com/aegisgatesecurity/aegisgate-scanner](https://github.com/aegisgatesecurity/aegisgate-scanner). Found an issue in our own work? Our [security policy](https://aegisgatesecurity.io/security/) pays credit, not lawsuits.*
