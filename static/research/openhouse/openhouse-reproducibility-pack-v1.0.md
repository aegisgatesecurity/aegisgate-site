# OpenHouse Reproducibility Pack v1.0
*AegisGate Security — OpenHouse research charter §6. "Trust us" becomes "run it yourself."*

**Status:** staged 2026-12-27 for post-freeze publication. Everything below is
the exact method that produced our published receipts — including the parts
where our own first measurements were wrong and the protocol caught them.

---

## 1. What this measures

The internet-facing population of agent-protocol endpoints (MCP today;
A2A/ANP baselines staked) and their **anonymous exposure posture**: what an
unauthenticated client learns — or can invoke — from a random scanner's
position. Three questions, in tier order:

1. **Existence** — how many endpoints are fingerprintable in public indices?
2. **Identity** — what software, and how concentrated? (monoculture detection)
3. **Posture** — does an anonymous handshake get a session? A tool catalog?
   Shell-shaped tools?

## 2. The tier ladder (T0 → T3)

| Tier | Action | Cost | Output |
|---|---|---|---|
| **T0** | Index-fingerprint queries (Netlas API / Censys / Shodan) | $0, passive | per-fingerprint counts + hostnames |
| **T1** | Enumerate: facet-slice T0 by geo/org (US, CN, DE, SG, GB; Linode, Huawei, Alibaba, Amazon, Google) | $0 | bounded population sample |
| **T2** | Two-request posture rails (live endpoints) | 2 requests max | handshake/catalog receipt |
| **T3** | Founder adjudication, blind protocol | human | labels + quotable numbers |

## 3. Exact fingerprint catalog (query strings verbatim)

**MCP (Netlas syntax; Censys: `web.endpoints.http.body:"..."` / Shodan: `http.html:"..."`):**
```
F1_conformant_header : http.body:"mcp-protocol-version"
F2_capability_json   : http.body:"jsonrpc" AND http.body:"serverInfo"
F3_sse_legacy        : http.body:"event:" AND http.body:"endpoint" AND http.body:"mcp"
F4_eventstream       : http.body:"text/event-stream" AND http.body:"mcp"
F5_mcp_jsonrpc       : http.body:"mcp-server" AND http.body:"jsonrpc"
F6_fastmcp_banner    : http.body:"FastMCP"
F7_lab_template_id0  : http.body:"Lab MCP Server" AND http.body:"execute_shell_command"
```
**Agentic protocols (A2A / ANP, staked t=0 2026-12-27):**
```
A2A_card_fields   : http.body:"defaultOutputModes"
A2A_transport     : http.body:"preferredTransport"
A2A_card_protocol : http.body:"agent-card" AND http.body:"protocolVersion"
ANP_did           : http.body:"did:wba"
A2A discovery docs: GET https://<host>/.well-known/agent-card.json  (static, passive)
```

## 4. The two-request posture rails (T2) — exact protocol

- **Request 1:** one protocol-standard `initialize` (MCP) JSON-RPC POST to
  `https://ip:443/mcp`, fallback `:80`. Honest User-Agent
  (`AegisGate-OpenHouse/1.0 (research census)`).
- **Request 2:** `tools/list` **ONLY IF** the initialize granted a session
  anonymously. No session → no second request.
- **Hard limits:** max 2 requests per endpoint, max 2 endpoints per server,
  1.5s pacing between requests. **Never:** credential guessing,
  auth bypass, tool invocation, fuzzing, CVE probing.
- Reading published discovery documents (agent cards, registry listings) is
  a static GET — Tier-0-class passive, no rails triggered.

## 5. Honest coverage notes (read before reproducing)

- **Row caps:** all three indices cap free-tier results (~17–20 rows/query).
  T0 counts are **lower bounds**, and page 2+ can repeat page 1 (observed on
  Netlas). Facet-slicing is how you bound a population, not deep pagination.
- **Index realities (validated 2026-12-26/27):** Censys + Shodan free API
  tiers are UI-only for these query types; Netlas free API is fully
  scriptable (browser-shaped headers required — bare `urllib` gets
  Cloudflare 1010) with a **real daily query quota** (we exhausted it twice;
  plan ~40–50 queries/day and protect your cadence runs first).
- **The overmatch lessons (ours, published against ourselves):**
  - Substring matching lies: our census heuristic's `|sh` pattern matched a
    **markdown table cell**; `"Lab MCP Server"` name-search tokenized into
    8,624 false candidates. Only two-anchored detection (name + tool pair +
    protocol shape) counts.
  - Content-shape ≫ rule-level: fetch-and-execute *content matches* ran
    ~100:1 ahead of genuine install-directive *detections* (384 vs 4). Most
    instruction-shaped text is documentation. Measure with anchored
    detectors before quoting rates.
  - "Duplicates" ≠ copying: 223 duplicate SKILL.md files were one author's
    multi-harness packaging fan-out, not plagiarism. Cluster composition
    before you name a pattern.
- **Anonymous catalog ≠ vulnerability:** an open catalog is an exposure
  finding; severity requires the tool surface (shell-execution shapes) and
  stays aggregate-only until adjudicated.

## 6. Adjudication protocol (T3)

- **Class-based, not item-based:** findings consolidate into pattern classes;
  the adjudicator (AegisGate founder, blind to provenance/author identity)
  rules per class with working assessments recorded but no pre-ruling.
- **Classes observed in practice:** ATTACK (genuine directive), BENIGN,
  BENIGN-BUT-SUSPECT ("flag, don't alert" — monitor-tier), per-file rulings
  for singleton candidates, aggregate-only for self-inflicted exposures
  (no victim notification), SUSPICIOUS quarantined pending ruling.
- **Every number is a receipt:** raw captures on disk, hashes for frozen
  corpora, dated snapshots. Corrections land in the same receipt trail as
  the original claim.

## 7. Reproduction recipe

```
1. T0: run the fingerprint catalog (§3) on any index you have access to;
   record counts + hostnames per query, per slice (§2 facets).
2. T1: slice by geo/org until the population is bounded or quota ends;
   state which.
3. T2: against enumerated endpoints, run the rails (§4) — 2 requests max.
4. T3: classify by class (§6); do not publish victim identities.
5. Publish: counts with denominators stated BOTH ways when concentration
   exists (per-instance and per-deployment), honest-coverage notes attached.
```
Reference scripts (interfaces): `census_netlas_snapshot.py` (weekly series,
per-slice counts), `openhouse_phase2_stratum1.py` (T2 rails),
`census_revalidation.py` (single-pinned-tab UI revalidation, URL-verified).

## 8. Receipts produced by this method (as of 2026-12-27)

- MCP: 294/643 (Censys Q1/Q2), 200-population (Shodan, 75 enumerated),
  monoculture template 63/69 stratum-1 handshakes (F7 series), 73-day stale
  registry listing, shodan75 posture (69/75 granted, 64 anonymous catalogs).
- A2A/ANP t=0: 4–19 / 5 IPs per fingerprint, 15 hostnames, first-wave
  agents characterized by published card reads.
- Skills census: 2,344 unpinned refs / 104 repos; 1,239 npx occurrences →
  35 packages (~630 with `-y`); fan-out amplification ≤9×; 4 genuine
  install-autorun detections (ATTACK-class).
- Disclosure pilot: SpecBridge before/after pair (same-day fix verified).

*Charter: research-charter-openhouse-v1.0. Method errors are ours and are
published with the findings. Run it yourself — then tell us what we missed.*
