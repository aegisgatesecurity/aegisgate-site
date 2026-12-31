# OPENHOUSE QUOTABLES LOCK v1.0 — FROZEN 2026-12-31T21:00Z
# THE ONLY numbers OpenHouse prose may quote. Built programmatically from the banked receipts (never in-run intermediates); every figure recomputed here, CI = Wilson 95%. Provenance block at the end. Corrections to any figure happen as RECORDED CORRECTIONS with a new lock version, never a silent edit.

## STRATUM 1 — Shodan F2-capability frame (n=75 hosts, 2026-12-27, two-request rails)
- Answered the anonymous MCP handshake: 69 of 75 = 92.0% (CI 84–96%) — INCLUDING the 5 founder-excluded HTML agent-bait endpoints.
- Real MCP endpoints behind those handshakes: 64 of 75 = 85.3% — the 85%-class quotable, INCLUDING template clones (denominator = all enumerated hosts).
- Anonymous full-catalog exposure among live REAL-MCP endpoints: 64 of 64 = 100% — of these, 63 of 64 are ONE homogeneous template (its default catalog: execute_shell_command + terminal_execute).
- EXCLUDING the homogeneous-template cluster (founder-adjudicated both-denominators rule): 12 hosts remain — 1 real diverse MCP with an anonymous read-shaped catalog (8.3% of the non-template frame), 5 HTML agent-bait (excluded class), 6 unreachable.
- DISJOINT PROOF: 63 template + 1 diverse + 5 excluded-bait + 6 unreachable = 75. No host counted twice.

## STRATUM 2 — Netlas index frame (n=116 hosts, 2026-12-29/30, two-request rails)
- Root-pass live handshakes: 9 of 116 = 7.8% (CI 4–14%).
- Path-refinement pass (36 hosts x 2 paths): +5 recovered handshakes.
- MERGED live endpoints: 14 of 116 = 12.1% (CI 7–19%) — the frame-honesty triple ships as (7.8% root / 12.1% merged / 92.9% conditional), never alone.
- Anonymous full-catalog exposure among live endpoints: 13 of 14 = 92.9% (CI 69–99%) — the 92.9% conditional quotable, CI 70–99, both denominators stated (13 of 14; 116-host frame).
- Failure taxonomy of the 102 non-live hosts (adjudicated Class D): 38 net errors, 31 path/method mismatches at root, 25 malformed responses, 5 refused-class codes.
- DISJOINT PROOF: 9 root + 5 path-recovered = 14 live; 14 live + 102 not-live = 116 frame. Taxonomy classes enumerated by the receipt, no overlap with live.

## CROSS-STRATUM CONVERGENCE (the single-direction finding)
- Conditional anonymous-catalog exposure among live listeners: stratum 1 = 100.0% of live real-MCP (64/64); stratum 2 = 92.9% of live endpoints (13/14). Both strata, same direction: an endpoint that answers at all overwhelmingly answers with its catalog.
- RECORDED CORRECTION CANDIDATE (honesty ledger): the stratum-2 adjudication sheet phrased the convergence line as "stratum 1 conditional exposure 85% of live listeners" — the computed conditional is 100% of live REAL-MCP listeners (64/64; the 85%-class figure is the full-frame quotable, not the conditional). If prose quotes the conditional, use the recomputed value above; do not inherit the sheet phrasing. Correction to be recorded in the paper's corrections ledger when drafted.

## FOUNDER-ADJUDICATED SEMANTICS (binding on prose)
- Both denominators always: template-clone-inclusive AND exclusive figures appear together.
- The triple (root / merged / conditional) ships as one sentence in the paper, per Class D.
- Aggregate-only; no IPs, hostnames, operator names, or specimen bytes in publication (hashes only). The 5 agent-bait endpoints are an ENUMERATED-PRECISION finding with the deliberate-bait caveat.
- Lounge/SAS commercial postures: named public products, posture-not-victim framing (founder-ruled classes A/B/C, 2026-12-30).

## PROVENANCE
- census-snapshots/openhouse-phase2/stratum1-shodan75-results.json (75 rows, incremental, adjudicated per-row)
- census-snapshots/openhouse-phase2/stratum2-posture-2026-12-30.json (116-host root pass)
- census-snapshots/openhouse-phase2/stratum2-posture-paths-2026-12-30.json (36x2 path refinement)
- phase2-stratum1-adjudication.md + openhouse-stratum2-adjudication-2026-12-30.md (founder rulings 2026-12-27/30)
- research-charter-openhouse-v1.0.md (publication doctrine); openhouse-reproducibility-pack-v1.0.md
- Pass A reproduction (60,941 exact) — separate instrument, separate artifact; not a quotable here.

## V1.1 ADDENDUM — AGENTIC-PROTOCOL t=0 QUOTABLES (frozen 2026-12-31T22:00Z)

New figures require a new lock version, not a silent edit. Source: census-snapshots/agentic-protocols-t0-2026-12-27.json (banked 2026-12-27, founder GO same day).

- A2A internet surface at t=0 (2026-12-27, Netlas page-1 distinct IPs, cap-bounded consistent series): 4 IPs (agent-card defaultOutputModes), 6 IPs (preferredTransport), 19 IPs (agent-card AND protocolVersion) — the fingerprint band is 4-19 distinct IPs.
- ANP internet surface at t=0: 5 IPs (did:wba).
- Population evidence: 7 hosts read passively via published discovery documents (/.well-known/agent-card.json static GETs — no handshakes, the most conservative rails); first-wave A2A deployments include an industrial instrumentation agent (Concord · Northbrook Instruments, A2A protocolVersion 0.3.0) and a Finnish e-commerce assistant (tekoalydani.com).
- THE SCALE QUOTABLE: the agentic-protocol internet at t=0 is an order of magnitude below MCP's measured ~200-host surface — roughly where MCP was in 2025. The growth curve starts at this receipt.
- Provenance: agentic-protocols-t0-2026-12-27.json; banner entry "AGENTIC-PROTOCOL LANES — A2A/ANP t=0 BASELINE STAKED" (2026-12-27). No posture claims made for A2A/ANP hosts: discovery documents are published files; reading them is population evidence, not exposure measurement.

## V1.2 ADDENDUM — MCP GENERATIONS + AGENT-API t=0 (frozen 2026-12-31T22:30Z)

Sources: census-snapshots/openhouse-q3q4-2026-12-28.json; census-snapshots/agent-api-census/t0-2026-12-28.json .. t0-2026-12-31.json. All Netlas page-1 distinct IPs (cap-bounded, consistent series).

- WITHIN-MCP LEGACY-TRANSPORT GENERATION (Q3, 2026-12-28): SSE-legacy fingerprint 18 distinct IPs; text/event-stream+mcp 19; the legacy 2024-11-05 protocol marker 16 — the old-protocol generation is present, not negligible.
- WITHIN-MCP FASTMCP CLASS (Q4, 2026-12-28): FastMCP banner 16 distinct IPs; FastMCP+uvicorn 18; FastMCP+mcp-go 5; concentration skews Alibaba (13), Linode 4, Huawei 1 — the same hosting neighborhood as the stratum-1 lab cluster.
- AGENT-API LINE (LangServe-generation), t=0 series, four daily receipts 2026-12-28..31: langserve banner 0; /invoke+openapi fingerprint 14 distinct IPs (t0-2026-12-31) — a fourth measured surface line, accruing daily.
- UNMEASURED, NAMED: ACP (Agent Communication Protocol) has no fingerprint in the t=0 baseline — the paper states this; measurement is the program's open item.
- METHOD CAVEATS (binding): (a) Netlas body-indexing cannot see the stratum-1 lab-template cluster (its F7 id:0 reads 0 while Shodan confirmed 63 live) — every Netlas-derived bound UNDERCOUNTS the monoculture; lower-bound language must carry this. (b) Geo-facet slices return 0 across all five countries while org slices return non-zero — a known query-shape defect in the series instrument, not a real zero; printed as a known defect.

## V1.3 ADDENDUM — SOAK/INSTRUMENT QUOTABLES (frozen 2026-12-31T23:15Z)

Source: openhouse-soak-data/fp-packs-series.json, extracted from the rig's 15 daily FP-pack artifacts (Dec 17-31; attack phase Dec 19-31). Final day-14 receipt lands at window close (2027-01-01T00:00Z); any delta updates as a v1.4 addendum.

- Benign blocks: 0 on ALL 15 pack-days (0 total) — the redline held every day of the soak.
- Attack-band blocks: 1,284 total across the attack phase, 92-108 per day; events 118-131/day; unattributed: 0.
- Fleet: 40/40 containers, every digest of the window; container restarts 0; kernel hung tasks 0 (every digest); pg FATALs 0 (every 30-min window).
- p95 latency band across the window: ~4.8-8.0ms (digest series).
