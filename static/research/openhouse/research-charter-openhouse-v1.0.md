# RESEARCH CHARTER — OPENHOUSE : A Measured Census of the Internet-Facing MCP Ecosystem

Status: RATIFIED v1.0 (founder GO 2026-12-26) — carved in stone. Amendments require founder GO.
Author lane: research (internet-exposure-census skill, founder-GO'd 2026-12-26)
Home: ~/.hermes/recensus/tier2-quarantine/ (snapshots) + this charter in the repo
post-thaw. Baseline t=0: 2026-12-26 (receipted).

## 1. Purpose

Establish the first methodologically published, reproducible measurement of
the internet-facing MCP ecosystem — its size, growth, distribution, and
protection posture — as standing evidence for AegisGate's mission claim
("Secure every AI interaction. Prove it.") and as a public directory-trust
and protocol-safety contribution.

Hypotheses under test (registered at t=0, before further data):
H1. The conformant population (spec-complete handshakes) is smaller than
    the non-conformant population. [t=0 evidence: 294 vs 642 → supported]
H2. The SSE transport generation is extinct on the public internet.
    [t=0 evidence: 1 hit → supported]
H3. The protection rate (fraction of endpoints granting anonymous
    handshakes/tool catalogs) is materially above zero across the wild
    population, consistent with the directory-listed sample (38% anon
    handshake, 16% anon catalogs, measured 2026-12-26 on 107 endpoints).
    [Phase 2 tests this]
H4. The population is growing week-over-week. [Snapshots test this]
H5. A single framework monoculture (FastMCP-class defaults) dominates;
    its default configuration posture shapes the ecosystem's exposure.
    [t=0 evidence: uvicorn/encode dominance → supported]

## 2. Scope

- Protocol: MCP (Model Context Protocol) today. The method generalizes to
  any protocol generation with fingerprintable banners/headers; extensions
  to other AI-interaction protocols are future work under this charter's
  rails.
- Population: internet-facing endpoints as observed by public scanning
  indices (Censys, Shodan, Netlas) and public directories (MCP Registry,
  skills.sh, glama, smithery-class). "Internet-facing" = reachable without
  credentials at the transport layer.
- NOT in scope: private/internal deployments (unmeasurable by design and
  rightly so), client-side agents, or any endpoint behind authentication
  we would have to defeat (we don't).

## 3. Method (the tier ladder, codified)

Tier 1 — confiscated/labeled corpora (ground truth; label-noise caveat
recorded). Tier 2 — live directory + index census (this charter's core).
Tier 3 — canary deployment (thaw-gated; separate protocol).

Census mechanics (all three indices):
- Noise ceiling measured first; fingerprint precision validated against
  known endpoints before recall is trusted.
- Fingerprint catalog (registered, versioned): F1 mcp-protocol-version
  header (conformant floor); F2 jsonrpc+serverInfo body (capability
  population); F3 SSE-legacy signature; F4 text/event-stream+mcp;
  F5 mcp-server+jsonrpc; F6 FastMCP banner; plus host-side equivalents.
- Each index reported as an INDEPENDENT LOWER BOUND; inter-index spread is
  itself a finding (indices see different infrastructure).
- Per-query row caps are per-QUERY (Censys ~17, Shodan ~20, Netlas 20) —
  enumeration via facet-slicing (country → org → port), converges.
  Proven: 75/200 in 24 free queries (2026-12-26).

Growth curve: weekly snapshot of the same fingerprint catalog on all three
indices, appended to dated receipts. Retro history is not purchased
absent a founder GO with receipts; the forward curve is free and starts
at t=0 (2026-12-26 baseline, banked).

## 4. Ethics rails (founder-ratified, non-negotiable)

- Static, passive, or protocol-standard contact only. We run nothing we
  sweep; we install nothing; we load no skill. Index queries are passive
  OSINT. A protocol-standard handshake to a PUBLISHED endpoint is the
  client behavior the endpoint exists to serve — one initialize, honest
  UA, no credentials, no bypass attempts, no tool invocation, no
  fuzzing, max 2 requests/host (Phase 2 budget).
- Internet-wide uninvited handshakes are NOT conducted. Stratified bounded
  sampling (~200-400 hosts, Phase 2) is the approved substitute.
- Receipt-at-scan-time: every run produces a dated receipt with counts and
  honest-coverage labels. (Proven necessity: the LeaderboardCoup corpus
  became unrecoverable within days of takedown.)
- Publication doctrine: AGGREGATE NUMBERS ONLY. No IP lists, no hostname
  lists, no operator names, no specimen bytes (hashes only). Honest
  coverage footer on every artifact (lower-bound framing, fingerprint
  precision disclosed, index vintage noted).
- Disclosure: confirmed-malicious findings → private report, 72h window,
  founder adjudicates every disclosure personally (blind protocol).
- Keys and accounts: free tiers only unless the founder approves a
  purchase with receipts. API keys live in attachments, read at runtime,
  never typed or stored.
- Conflicts of interest: the methodology section of any publication is
  complete and public regardless of what we sell; measurements are taken
  before any product claim that cites them.

## 5. Phase 2 — Protection-rate sampling (founder-GO'd 2026-12-26)

- Frame: enumerated endpoints from the three-index census (facet-sliced,
  coverage % receipted per stratum).
- Sample: ~200-400 hosts, stratified by index × ASN-class × fingerprint
  (conformant F1 vs capability F2).
- Instrument: one MCP `initialize`; tools/list ONLY if a session is
  granted anonymously. Record: live/dead, auth gate, anonymous catalog
  size. Nothing else. No invocation.
- Output: protection rate with confidence interval; the headline number:
  "what fraction of the internet's MCP endpoints hand their tool catalogs
  to strangers."
- Execution: post-freeze per calendar discipline (Mon co-publish and the
  v0.15.5 chain take precedence).

## 6. Cadence and infrastructure

- Weekly (automated): Netlas API fingerprint batch → dated snapshot
  receipt. Cron job alongside the red-team/skillsrot jobs.
- Weekly (agent-driven): Censys + Shodan UI snapshots (founder's logged-in
  browser session, CDP method per skill) + directory delta sweeps per the
  Tier 2 spec.
- Monthly: CT-log hostname axis via crt.sh (cert-bearing population only,
  labeled as such).
- Baseline: t=0 = 2026-12-26 (all receipts banked in
  ~/.hermes/recensus/tier2-quarantine/).

## 7. Publication route (founder's gate at every step)

- Method paper / technical report (post-thaw; complements the parked SSRN
  piece per the one-coherent-article doctrine — this census is a distinct
  work from the response-side piece).
- Directory-trust lane posts (quarterly, receipts-only) reference the
  census without raw data.
- Founder adjudicates before any public artifact. Names, framing, and
  claims follow house doctrine (evidence-first, no overselling).

## 8. Versioning

This charter is versioned with the research. Amendments require founder
GO. Hypotheses are registered before the data that tests them; that is
the difference between a census and a fishing trip.
