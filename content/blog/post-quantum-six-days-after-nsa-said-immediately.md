---
title: "Post-Quantum, Six Days After the NSA Said 'Immediately'"
slug: post-quantum-six-days-after-nsa-said-immediately
description: "On December 3, NIST disclosed AI cryptanalysis findings and the NSA told operators to immediately accelerate CNSA 2.0. Six days later, here is our PQC migration — every serving surface on hybrid X25519MLKEM768, six signing surfaces dual-signing ML-DSA-65, and one real forgery bug the migration caught before any algorithm work. Receipts included."
date: 2026-12-09
author: Josh Colvin
draft: false
tags:
  - post-quantum
  - cryptography
  - ai-security
  - ml-kem
  - ml-dsa
  - cnsa-2
---

On December 3, NIST published a statement on AI-accelerated cryptanalysis findings. The NSA's guidance was two words long in spirit: *immediately accelerate* CNSA 2.0. A joint agency statement followed, eight major tech firms made commitments, and Reuters, CNN, and Nature all ran the story within the news cycle. On December 8, RSA put out its own statement.

If you're a security buyer or an engineer evaluating AI security vendors right now, your inbox is full of PQC press releases. Most of them are timelines and roadmaps. This post is not a roadmap. As of today, December 9 — six days after the NSA statement — AegisGate's migration is done and verified, and this is what it cost, what it fixed, and what it can't do yet.

## The Transport Half: X25519MLKEM768, Default, Everywhere

Every serving surface AegisGate operates now negotiates TLS 1.3 with the hybrid `X25519MLKEM768` key exchange by default. That's Platform on :8443, :8080, and :50051, Rampart's MITM interception on both legs, and the MCP server.

Default-on is a claim, so we proved it the adversarial way. We ran MLKEM-only client probes against every surface — clients that refuse to negotiate anything without ML-KEM — and completed full synthetic request/response round-trips, including through Rampart's MITM path on both the client-facing and upstream-facing legs. If any surface were silently falling back to classical key exchange, those probes would have failed. They didn't.

Two things keep this from regressing:

- A **84-manifest audit** covering every deployment surface, so no config drifts off the hybrid default unnoticed.
- **CI guard tests** that fail the build if a configuration pin attempts a downgrade. A future engineer can't quietly turn ML-KEM off to fix an integration bug at 2am. The build will not let them.

This is hybrid, not ML-KEM-only, and that's deliberate: X25519 stays in the exchange so we retain security against classical adversaries even if ML-KEM's security argument degrades, and vice versa. We are not betting the transport on the newest algorithm alone; we're betting it on the conjunction.

## The Identity Half: ML-DSA-65 on Six Signing Surfaces

Transport without signatures is half a migration, so all six of our signing surfaces now dual-sign with ML-DSA-65 — classical signature plus ML-DSA in the same envelope — using Go's standard library `crypto/mldsa` (Go 1.27). The surfaces: evidence and attestation records, licenses (v1 licenses grandfathered to their natural expiry rather than re-issued out from under anyone), Rampart's MITM CA with client-adaptive leaf certificates — an ML-DSA leaf minted for capable clients at 3.0ms per mint — MCP request authentication plus the SDK migration doc, and Lens in the browser, where WebCrypto feature-detection picks ML-DSA when available and falls back to ECDSA when it isn't, with cross-language byte-equality of signatures proven between Go and JavaScript.

Dual-signing, not cutover, for the same reason as the hybrid key exchange: existing clients keep working, capable clients get quantum-resistant signatures, and neither population breaks.

## The Beat That Justifies the Whole Post: The Migration Found a Real Bug

Here's the part that makes this more than a checklist post.

Before touching any algorithm, we audited what we were about to make quantum-resistant. That audit found a **live forgability bug** in Lens entitlement attestation: the attestation's verification key traveled *inside the signed payload itself*.

Sit with that for a second. The signature verified against a key the attacker controlled. Anyone could forge an entitlement attestation — with any key, classical or quantum. The post-quantum migration would have been irrelevant; there was no cryptographic wall to begin with. A "PQC-ready" badge on top of a self-attesting attestation would have been a lie with better math.

We fixed it with an embedded keyset anchor — the verification key now lives outside the payload, anchored in the client — in commit `2e63f92`, before any algorithm work. Found, fixed, and only then better. That ordering is the entire argument for doing the audit before the migration instead of after: bolting ML-DSA onto a broken trust chain produces quantum-resistant forgeries.

## Field Safety: The G2 Window

Migrations break things, so ours has explicit semantics. G2 licenses get **issuance-date-keyed sunset windows**, keyed to June 30, 2027, so nothing already in the field breaks when the signing surfaces change. Deployed installations keep their existing verification paths until their window closes; new issuance is on the new path from day one. Nobody wakes up to a surprise.

## The Honest Externals

We do not overclaim, so here's what this migration does *not* mean:

- **cosign ML-DSA is "not planned" upstream.** Our container signing pipeline stays classical until sigstore ships ML-DSA support — and if they don't, we'll say so and live with the classical leg rather than pretend.
- **Public WebPKI ML-DSA is not CA/Browser Forum-approved.** No public CA can issue an ML-DSA leaf cert yet, so our browser-facing TLS stays hybrid classical until the CAB Forum acts. Rampart's MITM CA can mint ML-DSA leafs because it's our internal CA with our own client-adaptive logic — that's a different trust domain and we treat it as one.
- **Safari and Firefox have no ML-DSA in WebCrypto.** That's why Lens feature-detects and falls back to ECDSA. Chrome users get ML-DSA; the others get a working product with a classical signature until their browsers catch up. We named the fallback rather than hiding it.

## The Receipts

- TLS 1.3 + X25519MLKEM768 default on every serving surface: Platform :8443/:8080/:50051, Rampart MITM both legs, MCP — live-proven with MLKEM-only client probes completing full synthetic round-trips.
- 84-manifest audit across all deployment surfaces.
- CI guard tests blocking config-pin downgrades.
- Six signing surfaces dual-signing ML-DSA-65 via Go stdlib `crypto/mldsa` on Go 1.27.
- Rampart MITM CA client-adaptive ML-DSA leafs at 3.0ms/mint.
- Lens cross-language byte-equality between Go and JS signatures, proven.
- The forgery bug: found, fixed via embedded keyset anchor in commit `2e63f92`, before any algorithm work.
- G2 issuance-date-keyed sunset windows (2027-06-30): zero field breakage.

## Adjudicate Us

The NSA said *immediately*. We took that literally, published what it actually took, and published the bug we found on the way. If you're evaluating vendors this month, don't ask them for their PQC roadmap — ask them to prove their current key exchange negotiates ML-KEM with a client that refuses anything else, and ask them what their pre-migration audit found. If the answer to the second question is "nothing," they either didn't look or didn't look honestly.

Pull the repos, run the probes yourself, check the commit, try to forge what we fixed. Whatever you find, we'll fix it and be better for it.

**Secure every AI interaction. Prove it. Adjudicate us.**

---

*Josh Colvin is the founder of [AegisGate Security](https://aegisgatesecurity.io), building open-source, self-hosted AI security. Apache 2.0. No telemetry. No data egress. [GitHub](https://github.com/aegisgatesecurity).*
