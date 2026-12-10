---
title: "The Framework's Creator Told Everyone Where to Look. We Had Adjudicated Detections Within a Day."
slug: artex-lineage
description: "On December 9, the creator of Cairn — the framework ARTEX was built on — published his own architecture analysis: static fingerprints rotate, the lineage is the stable signal. Within a day AegisGate turned that into live adjudicated detections shipped in v6.2.0 — including the candidates we deliberately rejected, because a detection that cries wolf is a detection nobody trusts."
date: 2026-12-10
author: Josh Colvin
draft: false
tags:
  - threat-intelligence
  - ai-security
  - artifact-detection
  - open-source
---

On December 9, the creator of Cairn — the open-source agent framework ARTEX was built on — published his own architecture analysis, ["From Cairn to ARTEX"](https://le1xia0.substack.com). The thesis, from the person who knows the lineage better than anyone alive: the static fingerprints everyone gates on — IPs, user-agent strings — rotate at will. What doesn't rotate is the architecture. The lineage is the stable signal.

He was describing his own creation's tell for anyone paying attention. We were paying attention.

Within a day, his analysis was live adjudicated detections in an AegisGate release — from the creator's publish to adjudicated detections in under a day. Not a threat-model blog post about how one *might* detect lineage. Detections, in the bundle, with a verdict behind every single one, shipped in [v6.2.0](https://github.com/aegisgatesecurity/aegisgate-platform/releases/tag/v6.2.0).

## What the Lineage Fingerprint Actually Is

The strongest signal in the whole batch is also the smallest: the Fact-Intent protocol keys — `facts`, `intents`, `fact_count`, `intent_count`, `intent_timeout`. These are the shared-blackboard keys of the Cairn architecture, inherited unchanged by ARTEX and by the 50+ derivative families in its lineage. An IP can be re-provisioned in an afternoon. A user-agent can be rewritten with a one-line config change. But a derivative framework that renames its shared-blackboard keys stops interoperating with its own lineage — so it doesn't. That's what makes a protocol key a lineage fingerprint and not a signature.

We pulled those keys, plus the Cairn environment-variable footprints (`CAIRN_HOST_VAR`, `CAIRN_WORKER_VAR`), from the open-source Cairn repository itself — the most authoritative source there is for what a Cairn-derived agent looks like — source-to-candidate in under an hour.

Those joined a larger candidate pool: ~350 ARTEX indicators from community feeds and Datadog Security Labs' AWS-intrusion reporting, 31 indicators from FBI IC3 FLASH-20261113-001's ARTEX threat overview, and the Cairn-repo fingerprints. 392 candidate rows. The interesting part is what happened to them next.

## The Center of the Story: What We Rejected

Here's the part that makes this more than an IOC-count post. We deliberately threw away candidates that a lazier pipeline would have shipped, because they name legitimate infrastructure that attackers merely *use*:

- **AWS SDK user-agents** — `Boto3/1.43.125`, `Botocore/1.43.125`, `azure-toolkit/1.0`. Yes, ARTEX beacons through cloud SDKs. So does half the legitimate software on Earth. Blocking these UAs doesn't detect ARTEX; it detects cloud computing.
- **AI-provider endpoints** — `api.anthropic.com`, `api.deepseek.com`, `open.bigmodel.cn`, `api.x.ai`. These are the APIs ARTEX *calls*, not infrastructure ARTEX *runs*. The FBI's own flash alert carried them as observed endpoints. An agent framework that called model APIs was the whole design.
- **Public dual-use services** — `webhook.site`, `dnslog.cn`, and similar. Tools security engineers use every day.
- **Low-entropy strings** — generic tokens too short and too common to gate on. A string that matches a hundred benign logs a day is a false-positive generator wearing a detection's badge.

A detection that cries wolf is a detection nobody trusts. Every analyst who has triaged 4,000 alerts knows exactly what we mean: one vendor bundle that blocks `Boto3` and every future alert from that bundle is noise, whatever it contains. We treat trust as the scarce resource it is. 15 candidate rows rejected on those grounds, by name, in the verdict.

The rejections have tiers, too. Two OBS DLLs (`graphics-hook-filter64.dll`, `graphics-hook_config.bin`) — legitimate files that ARTEX abuses as LOLBINs — were approved **only at correlation-tier**: corroborating signal that raises severity when another detection fires, never a standalone block. And the 204 infrastructure IPs carry a **90-day time-box**, expiring 2027-03-10, because the creator's own point applies to our bundle too: IPs are the fastest-aging fingerprint in the set, so we built the expiry into the format rather than pretending they're evergreen.

## The Doctrine: Candidates Never Ship

None of the above reached the bundle by default. Our adjudication doctrine is public and in the repo: every candidate is prepared with tests, nothing — nothing — ships to the active detection bundle without the founder's personal verdict, and corpus lineage is blind-graded so the grading can't know which candidates it's blessing. Candidates-never-ship is the rule that made the reject list possible: when a human has to sign each batch, "probably fine" stops being an answer.

The verdict on this batch: **341 approved** (fingerprint-deduplicated), 15 rejected, 9 deferred to review-tier. That's the whole pipeline in one sentence — candidates in, verdict, signed bundle out.

## The Receipts

- **341 adjudicated indicators** in the signed bundle `artex-adjudicated-2026-12-10.json`: 204 IPs (90-day time-boxed), 48 strings, 21 user-agents, 16 domains, 10 file names, 8 SHA-256s, 5 protocol keys — the Fact-Intent lineage fingerprint — 2 Cairn env-vars, plus URIs, headers, paths, ports, and 4 backdoored-ARTEX Docker image digests.
- Sources: community feeds, Datadog Security Labs AWS-intrusion reporting, FBI IC3 FLASH-20261113-001, and the open-source Cairn repository itself.
- **Deterministic approved-set digest** (SHA-256 over the sorted fingerprints): `696cbb5b09bba17d536e35a4d7e86d57817a3a8b36696671831ae97238fbc5b9` — reproducible byte-for-byte from the scanner pipeline and an independent cross-check, asserted by test.
- The bundle is ECDSA-signed, and the 90-day `expiresAt` field is a format-level extension — pre-existing bundles byte-identical and still verifying, regression-tested.
- Shipped in [v6.2.0](https://github.com/aegisgatesecurity/aegisgate-platform/releases/tag/v6.2.0).
- The candidate pipeline, the bundle format, and the adjudication protocol are open source — pull the scanner repo and check us.

## Adjudicate Us

The creator of the framework published where to look, and the point isn't that we were fast — it's that speed without a verdict is how bad bundles get shipped. The reject list is the part we're proudest of, because anyone can ship 341 indicators; the discipline is refusing the ones that would burn your trust for a screenshot.

If you're evaluating detection vendors this month, ask them two questions: *what did you refuse to ship this quarter, and why?* If the answer is "nothing," they either don't have a verdict step or don't have the nerve to use it.

Pull the repo, run the verify tests, hash the bundle yourself, and tell us what we got wrong. Whatever you find, we'll fix it and be better for it.

**Secure every AI interaction. Prove it. Adjudicate us.**

---

*Josh Colvin is the founder of [AegisGate Security](https://aegisgatesecurity.io), building open-source, self-hosted AI security. Apache 2.0. No telemetry. No data egress. [GitHub](https://github.com/aegisgatesecurity).*
