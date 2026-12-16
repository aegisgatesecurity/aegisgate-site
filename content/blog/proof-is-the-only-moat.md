---
title: "Proof is the Only Moat"
slug: proof-is-the-only-moat
description: "Security through obscurity is over — and when everyone can see everything, the security claim dies with it. What replaces the claim is proof: signed evidence, published rejects, detected-vs-enforced honesty, and a reconciled AI Bill of Materials. A response to Mark Pesce."
date: 2026-12-16
author: Josh Colvin
tags:
  - ai-security
  - supply-chain
  - aibom
  - cyclonedx
  - transparency
  - receipts
draft: false
---

Mark Pesce argued this week in The Register that security through obscurity is finished — that AI-driven vulnerability discovery has made closed source indefensible, and that cyber-insurers, not customers, will force the industry into radical transparency because they can no longer price what they cannot see. ([Read his piece first](https://www.theregister.com/security/2026/12/16/security-through-obscurity-is-over-all-software-must-now-be-open-source/5316906) — the argument deserves the original, not my summary.)

I build AI security tooling for a living, and I think he's right about the direction — but the part that matters to defenders is what comes *after* transparency. When everyone can see everything, "trust us" stops being a position. Transparency doesn't kill the security industry; it kills the *claim*. What replaces the claim is proof, and proof is the only moat left.

## What proof actually means

Not a badge, not a certification logo, not a PDF with a scope statement. Proof is a specific thing:

- **Evidence a third party can verify without trusting your machine.** A hash chain sealed on your own box proves your bytes didn't change *if you believe your box*. A signature from a key you hold lets anyone verify — and when the audit trail is dual-signed classical plus ML-DSA-65 (3,309 bytes of post-quantum signature on every artifact, verified on-wire with the TLS 1.3 handshake showing the hybrid key exchange in the actual session transcript), the evidence survives the crypto transition your auditors haven't started worrying about yet.
- **The gap stated, not hidden.** We published detection telemetry last week that read 23 detections, 0 enforced — because the response-side tier in that build is monitor-only by design. A zero enforcement count presented without that sentence is a lie of shape, not just of number. Reporting detected-vs-enforced *is* the product being honest at the visible edge; a vendor that can't show you its gaps is a vendor that hasn't looked.
- **The rejects published next to the hits.** Our indicator corpus gets adjudicated line by line, and the rejection ledger ships with the bundle — every candidate we refused, with the reason. Anyone can diff what we accepted against what we refused and grade our judgment. That is what "receipts" means, and it is a much lower bar than people think: the discipline is mostly having the nerve to publish your error rate.
- **Results in formats your tooling already parses.** Scan output in SARIF, evidence as signed records, timestamps your SIEM can query. Proof that requires bespoke integration to read isn't proof — it's marketing with a certificate.

## The campaign Pesce treats as background

One detail in his piece deserves underlining: the premise is that AI-driven discovery campaigns — he names the Mythos and Artex families — have produced more findings than the industry can triage. Those campaign families aren't hypothetical to us. Their indicator families have been tracked in our adjudicated bundle since they surfaced; the same discovery wave that makes obscurity indefensible is the one our reject-ledger doctrine was built for. When discovery is infinite, triage *is* the product, and triage you can't audit is just a different kind of obscurity.

## The convergence nobody orchestrated

Here's the part I find more convincing than any single argument: watch the builders. In the last month, independently, three separate tool authors in the agent-security space arrived at the same epistemics from different directions — flight recorders that refuse to output "PASS" (integrity is not coverage; the hole map ships with the receipt), governance platforms that want scanner evidence as structured input rather than vendor attestation, and the comment-thread consensus that a green checkmark means "bytes observed," never "mission ready." Nobody coordinated this. The receipts-first position is emerging as the *industry's* survival trait because the alternative is being priced by insurers on your adjectives.

## The inventory nobody can fake

There's a layer underneath all of this that doesn't get enough attention in the transparency argument: **you cannot prove the security of what you haven't enumerated.** An insurer pricing an AI deployment doesn't need your opinion first — they need the manifest. Which models, which prompts, which RAG corpora, which MCP servers, which agents, wired to which protocols.

That manifest exists as a standard: the **AI Bill of Materials — a CycloneDX 1.6+ SBOM extended with AI-specific component types.** We implement it, and the reason is structural rather than fashionable: the security gateway sits at the boundary where the entire AI exposure surface passes through, so it is the one component in the deployment that can enumerate all five protocol pillars (HTTP, MCP, A2A, ACP, ANP) plus the models, prompt sets, and RAG corpora behind them — and it signs the result into an attestation envelope (JCS-canonicalized, keyring-signed, verifiable by any third party without trusting our machine). Our scanner emits the classic software side the same way: SPDX 2.3 JSON, a format your existing tooling parses.

And because a manifest is only proof if it's *live*, the agent registry reconciles the static AIBOM against runtime reality — drift detection that surfaces both directions of the lie: agents running in production that no BOM documents, and BOM entries with no live agent behind them. An inventory that can't be caught drifting is just another PDF.

This is what "radical transparency" looks like when the rubber meets an AI deployment: not an open-source repository, but a signed, verifiable, continuously-reconciled inventory of every component with agency in your stack. When the insurer asks, this is the artifact.

## What this does to the buying decision

If Pesce's insurer mechanism lands, the RFP question stops being "describe your security" and becomes "show us the evidence — signed, timestamped, and verifiable by our auditor without you in the room." Vendors who can answer that will charge more and win more. Vendors who can't will discover that transparency didn't kill them; the absence of proof did.

We didn't adopt this posture because an insurer asked. We adopted it because the founder's rule here has always been five words: *prove it, don't claim it.* But it's getting easier to argue every week, because the market is walking toward us: radical transparency makes every security claim a checkable assertion, and checkable assertions are the only ones that survive.

---

*What we're asking, concretely, of anyone building in this space: what would your auditor accept as proof? Not a certification — evidence. What's the smallest artifact you could hand a skeptical third party that would make them believe your security works? If the answer is a PDF, that's the gap.*

---

**Secure every AI interaction. Prove it.**

---

*AegisGate Security: deterministic detection for AI interactions — proxy, MCP server, artifact scanner, and browser extension. [aegisgatesecurity.io](https://aegisgatesecurity.io)*
