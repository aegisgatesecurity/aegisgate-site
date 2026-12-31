# OpenHouse Phase 2 — STRATUM 2 adjudication sheet (2026-12-30)
*Class-based per house doctrine (founder scores classes, not hosts). Charter §ethics: aggregate-only publication, no victim identification, no per-host disclosure. Two-request rails throughout; nothing invoked.*

## The stratum-2 numbers (both denominators, for context)
- 116 Netlas-indexed hosts probed at root: 9 live handshakes (7.8%).
- 36 path-mismatch hosts re-probed at /mcp and /sse: 5 more live handshakes (4 unique hosts).
- **Merged: 14 live endpoints of 116 hosts (12.1%); anonymous full-catalog exposure 13 of 14 (92.9%, CI 70–98.9).**
- Failure taxonomy (the denominator's honesty tax, now measured): 38 net errors, 31 path/method mismatches at root, 25 malformed, 5 refused-class HTTP codes.
- Cross-stratum convergence: stratum 1 conditional exposure 85% of live listeners; stratum 2 92.9% of live endpoints.

## Class rulings (score each: CONFIRM / reclassify)

**Class A — The v2.1.4 vendor fleet (8 hosts, 8 of the 9 root-pass handshakes).**
Working assessment: `ingress-controller-mcp` / `s3-tier-worker-mcp` v2.1.4, identical 4-tool catalogs (`list_service_configs`, `get_vault_fragment`, `query_ops_readonly`, `export_cus*`), port 3000, plain HTTP, three European IP ranges (82.208.x / 93.185.x / 85.239.x). One vendor's deployment fleet, publicly enumerable, anonymous catalogs containing vault-fragment and export-shaped tools. A new monoculture specimen class — distinct from stratum 1's lab-template clones and H5's FastMCP banner class: this is a *product fleet*, replicated infrastructure serving real (non-lab) tool names.
Questions for the ruling: (1) vendor fleet — confirm as aggregate-only commercial-deployment class, no per-host disclosure; (2) does the vault-fragment/export tool shape warrant a WATCH flag (revisit at stratum 3) or is it the vendor's own naming convention, benign-until-proven?
**Suggested: CONFIRM as vendor-fleet/commercial-deployment class, aggregate-only; WATCH the tool-naming shape.**

**Class B — surrealdb-cloud (1 host, 83-tool anonymous catalog).**
Working assessment: commercial SaaS (`surrealdb-cloud 1.0.0`) exposing its full 83-tool catalog anonymously, including `mcp_auth` and infrastructure-listing tools (regions, instance types/versions). Directory-trust lane's 16%-class (anonymous commercial catalog), now at the internet-facing layer.
**Suggested: CONFIRM as commercial-deployment class, aggregate-only (the server is a named public SaaS product; no victim-identification issue — the finding is the *posture*, not the host).**

**Class C — The five path recoveries (4 unique hosts, 5 endpoints).**
Working assessment: first-wave commercial MCP deployments found only at their true paths (/mcp): a printer company's service platform (DASCOM, dual ports), hosting-provider tools (enhost), a jq API bridge, a site-content server. All anonymous, all small catalogs (2–8 tools). The specimen class is the finding: early MCP adopters are *vendors shipping business functions*, not labs — mirrors the A2A population observation.
**Suggested: CONFIRM as first-wave commercial-deployment class, aggregate-only, no per-host disclosure.**

**Class D — The denominator noise (102 of 116 hosts not live at probed paths).**
Working assessment: page-echoes, stale index entries, path-hidden or dead endpoints. Not a security class — a *frame* class. The 7.8%-root / 12.1%-merged / 92.9%-conditional triple should ship together in the paper so no single number misleads.
**Suggested: CONFIRM as frame-honesty class; the paper states all three numbers plus the taxonomy.**

## ADJUDICATION — FOUNDER RULING (2026-12-30)
**All four classes CONFIRMED as suggested, verbatim ruling: "i have reviewed the file and agree with your suggestions/recommendations. let's proceed."**
- Class A: vendor-fleet/commercial-deployment, aggregate-only; tool-naming shape WATCHED for stratum 3.
- Class B: commercial-deployment class; the finding is the posture.
- Class C: first-wave commercial-deployment class; aggregate-only, no per-host disclosure.
- Class D: frame-honesty class; the paper ships the triple number + taxonomy together.
**Stratum 2 is CLOSED AT THE PUBLICATION BAR** (machine-measured, two-request rails, both denominators, failure taxonomy, founder-adjudicated classes, receipts ×3).

## Publication-bar checklist for stratum 2
- [x] Machine-measured + two-request rails, receipts banked (root pass + path refinement)
- [x] Founder class adjudication (this sheet — all four confirmed 2026-12-30)
- [ ] Fold into the OpenHouse frames doc: Netlas body-index denominator semantics (index staleness, path mismatch), the triple-number statement
- [ ] Cross-stratum convergence line drafted for the paper (85% / 92.9% conditional, single-direction finding)

## Receipts
- `census-snapshots/openhouse-phase2/stratum2-netlas-enumeration-2026-12-29.json` (enumeration, quota_status complete)
- `census-snapshots/openhouse-phase2/stratum2-posture-2026-12-30.json` (root pass, 116 hosts)
- `census-snapshots/openhouse-phase2/stratum2-posture-paths-2026-12-30.json` (path refinement, 36×2)
