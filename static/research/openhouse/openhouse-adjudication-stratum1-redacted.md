# OPENHOUSE PHASE 2 — STRATUM 1 ADJUDICATION (founder, 2026-12-27)

Source: Shodan-enumerated F2-capability hosts, 75 IPs, two-request rails
(one anonymous initialize; tools/list only if session granted; nothing invoked).
Full receipt: census-snapshots/openhouse-phase2/stratum1-shodan75-results.json
(75 rows, incremental, every endpoint recorded).

## Composition of the 75 (validated)

- **63× `Lab MCP Server: basic`** — one homogeneous template, each exposing an
  anonymous 2-tool catalog: `execute_shell_command` + `terminal_execute`. No
  auth at any layer visible within rails. (One additional lab-class instance
  failed serverInfo parse; counted with the cluster.)
- **1× real diverse MCP**: redacted:sha256:b29a0d91c983:443 — `2025-06-18` protocol, anonymous
  2-tool catalog: `dascom_device_detect`, `dascom_device_verify` (device
  detection/verification — read-shaped, no session issued).
- **5× HTML non-MCP endpoints** — answered POST /mcp with HTML pages whose
  titles are infrastructure-lure-shaped, in IP pairs sharing one instance name:
  - "Model Registry & Inference Gateway - gpu-gw-eu03" ×2 (redacted:sha256:0a7675651d86, redacted:sha256:b0fcea189d96)
  - "Billing Ledger & Webhook Relay - ledger-relay02" ×2 (redacted:sha256:728edb6d7ce3, redacted:sha256:dae387ef133b)
  - "Cluster Secret Broker (KMS v2) - k8s-kms-broker01" ×1 (redacted:sha256:b9599735cd75)
- **6× unreachable** (connection refused/timeout).

---

## FOR YOUR RULING

### Q1 — The 63-instance lab cluster
Already ruled in-session: aggregate-only monoculture finding, both-denominators
reporting approved ("including template clones: 92% handshake / 85% catalog
exposure; excluding homogeneous-template deployments: [recomputed]"). No
disclosure (self-inflicted exposures, unknown operators, aggregate doctrine).
Confirm or amend: **[ CONFIRM / AMEND ]**

Working note: the cluster spans the census org slices (Aliyun/Linode/Huawei) —
consistent with a tutorial/template deployed by many hands, or one fleet on
many IPs. Either way the finding is the template's defaults, not any operator.

### Q2 — The dascom MCP (redacted:sha256:b29a0d91c983)
Anonymous handshake granted, no session issued, anonymous catalog of 2
read-shaped device tools. Posture class: another open door, but the catalog
is detection/verification, not write-shaped.

Ruling: **[ BENIGN-posture / SUSPICIOUS / note ]**

### Q3 — The 5 HTML lure-shaped endpoints
Not MCP — answered with HTML at /mcp. Three observations for your ruling:
1. Their titles read as bait for exactly the things an AI agent or scanner
   would probe (model registry, secret broker, billing ledger).
2. IP pairs share one instance hostname (one "instance" behind 2 IPs, ×2
   products) — an orchestrated set, not organic web apps.
3. They matched the census F2 fingerprint because the pages embed
   jsonrpc/serverInfo tokens — either genuine content or deliberate
   scanner-bait (honeypot-class for agent traffic).

Ruling on classification:
- **[ EXCLUDE from the protection-rate denominator** (not MCP) **+ WATCH class**
  (revisit on next stratum; do not probe further within rails) **]**
- or: **[ OTHER — your note ]**

Also for your ruling: does the WATCH class go in the census noise-ceiling
receipt as an enumerated-precision finding (F2 fingerprint matches HTML
decoys), with the honest note that some may be deliberate bait?

---

## Housekeeping
Per rails: no further requests to any of these endpoints (2-request budget
spent or held). Stratum 2 (Netlas page-1 hosts per fingerprint) fires after
today's 16:30 snapshot when the quota resets. All results aggregate-only per
charter §4; the clone cluster finding is publishable as a pattern, no operator
identification.
