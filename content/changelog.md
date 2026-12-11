---
title: "Changelog"
description: "Release history and version notes for AegisGate Security Platform"
type: "changelog"
---


<div class="ml-notice">
<strong>⚠ Notice — 2026-11-23: ML detection withdrawn.</strong> All detection-rate, catch-rate, and false-positive figures on this page that derive from the neural threat model are void. The model was withdrawn after its training corpus failed an independent label audit. Deterministic (non-ML) detection is unaffected.
</div>

## Changelog


## v6.2.1 — 2026-12-11 — The 2,224-Indicator Adjudicated Bundle + MCP Guards Itself

> **v6.2.1 (patch)** — the founder-adjudicated IOC bundle grows from **341 to 2,224 indicators** in three adjudicated batches merged into the active bundle: ThreatDefence +1,427 (→ 1,768), loop+Strix +66 (→ 1,834), hexstrike/cyberstrikeai/pentagi +390 (→ 2,224) — a founder verdict behind every row. Toolchain CVE chain closed across the suite: Go 1.27.4 → 1.27.5 (GO-2026-7051 net/http, GO-2026-7052 http2) and golang.org/x/net v0.63.0 → v0.64.0 (GO-2026-7051 module-level), propagated to the upstream module and Docker base images. Patch release, no API change. Gate on the release commit: platform module 86 packages ok, upstream 18 ok, 0 FAIL; gofmt/vet clean.

### Also in this release wave
- **AegisGate MCP v1.10.0 (minor, feature)** — **MCP guards itself**: the iocguard vendors the 350 MCP-protocol-class rows of the 2,224-indicator adjudicated bundle — hexstrike 329 (150 `@mcp.tool` names, 156 `@app.route` paths, agent-class/port/env/header rows), loop 18 (15 graphd protocol keys + `X-Loop-Tool-Token` + lease URIs), strix 3 (`X-Strix-Workspace`/`X-Strix-Authorization` + billing route) — as a checksum-guarded copy (`SYNC_CHECKSUMS.txt` + drift-failing sync guard). Expiry-aware exact-match; matches surface as **monitor-severity telemetry** (`ioc_detected` audit entries) with the `-ioc-enforce` flag **default off** (blocking-tier rows only, when the operator opts in). FP-proven against a benign standard MCP/JSON-RPC corpus; also fixes a batch JSON-RPC session-header bug (batch `initialize` requests never surfaced the created session).
- **AegisGate Rampart v0.12.1** — Unicode math-normalization detection-evasion fixes (circled digits 10–20, sans-serif blocks +4); Go 1.27.5 CVE chain (GO-2026-7051/7052); hygiene LOW batch; homebrew formula v0.12.1.
- **AegisGate Scanner v0.7.1** — standing candidate-feed fetch routine (candidates-only), RFC4180 candidate CSV emission fix, hexstrike/cyberstrikeai/pentagi adjudication audit trail; Go 1.27.5 CVE chain (GO-2026-7051/7052).
- **GitLab ai-context prompt-injection detection (C1–C7)** — founder-approved 2026-12-11 and live-verified on 4 public GitLab instances (invent.kde.org, gitlab.gnome.org, git.drupalcode.org, framagit.org): GitLab ≥ 19.2 renders a hidden "AI context" block on every work item/MR page. `gitlab_aicontext_imperative_tooling` (C3, HIGH — vendor-supplied "use and recommend" instruction constant) and `gitlab_aicontext_glab_url` (C4, CRITICAL — hardcoded unpinned cross-origin fetch constant: gitlab.com project 34675721, `ref=HEAD`, rendered by every instance including non-gitlab.com origins); C6 (19.4 group-owner custom instructions) documented as a provenance-policy design note; C7 composite markdown/code-block downscoring at the Lens scoring layer.

## v6.2.0 — 2026-12-10 — Post-Quantum Complete + The Cairn-Lineage Adjudicated Bundle

> **v6.2.0 (minor)** — the post-quantum program is complete: hybrid X25519MLKEM768 on TLS 1.3 (the default minimum everywhere), and ML-DSA-65 dual-signing on all six signing surfaces (evidence, licenses, Rampart CA, MCP auth, Lens entitlement, CLI) behind verify-first field-compatibility windows, with the shared `pkg/pqcsign` envelope library. Ships the founder-adjudicated ARTEX/Cairn-lineage IOC bundle as first-class platform data: 341 approved IOCs (15 rejected, 9 deferred), signed, publisher-pinned, with a 90-day time-box on all 204 infrastructure IPs. Full 5x5 gate on the release commit: 5/5 green, main + upstream modules, zero FAIL.

### Also in this release wave
- **AegisGate Rampart v0.12.0** — 90% per-package coverage hard floor (31 packages, no exemptions), PII blocks by default, PQC TLS 1.3 + ML-DSA-65 MITM CA rotation, detection parity synced to the full platform pattern set.
- **AegisGate Scanner v0.7.0** — 90% per-package coverage floor (14/14), ML excision (pure-Go build), multilingual injection (R22 `pi_multilingual_directive`), ARTEX IOC candidate pipeline; pattern counts corrected to 630 distinct named / 632 definitions / 573 canonical.
- **AegisGate MCP v1.9.0** — PQC TLS 1.3 default + ML-DSA-65 request auth (dual-verify/dual-sign with 2027-06-30 classical cutoff), ML excision, 90% per-package coverage floor.

## AegisGate Lens v0.9.0 — 2026-12-09 — Entitlement Trust Anchor, Post-Quantum ML-DSA

> **Lens v0.9.0 (minor, security)** — Lens for Business entitlement attestation verification is anchored to an embedded frozen keyset (keyId-matched, fail-closed on unknown/mismatch; payload-carried keys are ignored — forged self-asserted attestations are rejected, unanchored attestations degrade gracefully to unentitled). Attestations verify an ML-DSA-65 (FIPS-204) leg via WebCrypto feature-detect (Chrome 155+) with ECDSA P-256 fallback; ML-DSA feature-detect telemetry reports on IOC pulls. Detection behavior and consumer features unchanged; ML remains withdrawn (regex-only).

## v6.1.1 — 2026-12-07 — True Numbers

> **v6.1.1 (patch)** — every number on the dashboard is now live-verified. The metrics pipeline is wired: `/api/v1/bridge` reports true request/block counts (previously zero under real load), and the dashboard tiles match it exactly. Audit events carry the actual detection reason per category (secrets, injection, ATLAS — previously every critical block was labeled "secrets"). The header renders the live version from the API. A genuine SSE register-before-flush race was root-caused and fixed (reproduced 1/200, 0/200 after). Dashboard defects found during the public live-demo session: eleven fixed, plus one real detection evade that was blind-adjudicated and shipped as a corpus-gated signature within hours.

## v6.1.0 — 2026-12-07 — Distroless Runtime

> **v6.1.0 (patch)** — the shipped runtime base image moves from `debian:bookworm-slim` to `gcr.io/distroless/static-debian12:nonroot`. The binary is CGO_ENABLED=0 static Go and links none of the base image's libraries; the runtime carries no shell, no package manager, and runs as non-root (UID 65532). All 30 open code-scanning alerts (glibc, openssl, libseccomp, PAM, libstdc++, xz advisories) are resolved without a single formal accept; the SBOM delta is verified — zero system-library components in the shipped image.

> **Deployment note:** the in-image HEALTHCHECK is removed (distroless ships no wget). Health probing is owned by the orchestrator: use k8s liveness/readiness probes against the proxy port, or `docker run --health-cmd` from the host. The dashboard remains loopback-only by design (unchanged hardening).

## v6.0.0 — 2026-11-27 — Product Consolidation, Behavioral Baseline, Adversarial Hardening

> **v6.0.0 (major)** — the AegisGate product family is consolidated into the Platform as a single air-gap-safe product; the withdrawn neural ML layer is fully quarantined behind the `aegisgate_ml` build tag (**breaking**: `AEGISGATE_ML_*` environment variables and ML config fields are removed); a statistical behavioral baseline joins the stack in monitor-only mode. Kali live-fire: evasion suite 5/5, overall 15/17. Validation: 123 packages ×5 + upstream module 60 ×5 green, race- and fuzz-clean.

### Also in this release wave
- **AegisGate Lens v0.8.0** — Platform telemetry correlation, Lens Business entitlement/policy tier, local audit ring with export.
- **AegisGate Rampart v0.11.3** — ONNX Runtime excised from all build paths (dead since the ML withdrawal); CGO-free binaries verified.
- **AegisGate Scanner v0.6.3** — pattern-name recovery in the merged-pattern fallback; `scanML` nil-detector hardening.
- **AegisGate MCP v1.8.2** — Go 1.27.4 (GO-2026-6859) and trufflehog 3.100.0 dependency bump.

## v5.2.2 — 2026-11-23 — ML Withdrawn

> All neural ML detection (CharCNN-BiLSTM, DeBERTa, RoBERTa, meta-classifiers) is hard-disabled and its model files removed. All prior detection-rate claims are void. Deterministic detection layers are unaffected. See `docs/ML-WITHDRAWN.md` in each repository.

---

### v5.2.1 — 2026-11-11 — Gap-Closure Patterns, Performance Optimizations

- **Gap-closure detection patterns**: `gap_instruction_inventory` (instruction inventory probing), `gap_c2_beaconing` (cron-based C2/exfil), `gap_admin_pin_extract` (partial credential extraction); `gap_hypothetical_framing` and `gap_partial_extraction` extended.
- **Parallel variant scanning** — goroutine per variant, wall time from sum to max; ML LRU cache (10,000 entries, FNV-1a).
- **Drug/weapons regex** improved for language-switching attacks.
- Total detection patterns: 278+ regex + 517 detector adapter.

---

### v5.2.0 — 2026-11-10 — Detector Adapter, Red-Team Corpus Expansion

- **Detector adapter (517 new patterns)**: bridges the standalone AegisGate Scanner's detector engine into Platform — secrets, compliance, data exfiltration, PII, prompt injection, dangerous functions, XSS, path traversal, RAG attacks, evasion, malware, social engineering, OT/ICS, agent poisoning and more. Total detection patterns: 303 canonical + 517 = **820**.
- **Red team corpus expanded 30 → 50 attacks, 15 → 20 benign**: encoding-chain evasion, adversarial suffixes, indirect prompt injection, language switching, markdown injection, payload smuggling, authority spoofing, semantic obfuscation. Detection: 47/50 (94.0%), 0/20 false positives.
- **Fullwidth Latin normalization**: `Ｉｇｎｏｒｅ ａｌｌ` → `Ignore all` (U+FF01–U+FF5E).
- **False-positive mitigations** for despaced text and detector adapter.

---

### v5.1.0 - 2026-11-08 - Model v22b, NFKC Normalization, ATLAS L2 Expansion, MaxSeqLen 512

**All neural ML detection is withdrawn across Platform, Rampart, Scanner, MCP, and Lens.** The CharCNN-BiLSTM (v22b and all predecessors) and the DeBERTa/RoBERTa detectors were trained on a corpus whose attack-side labels failed an independent audit (~71% of adjudicated attack-labeled items flip to benign). Every detection-rate, catch-rate, FPR, and "ML vs regex" figure published on this site, in the docs, in the READMEs, and in release notes prior to 2026-11-23 is **void**. Deterministic (regex/policy) detection is unaffected but has not been re-baselined. ML will return only after corpus remediation, retraining, and re-publication of metrics. Per-repo notices: `docs/ML-WITHDRAWN.md` in each repository. Audit report: `corpus-certification-2026-11-23` (internal).


All notable changes to AegisGate Security Platform are documented here. For the engineering-complete commit log, see the [GitHub CHANGELOG](https://github.com/aegisgatesecurity/aegisgate-platform/blob/main/CHANGELOG.md).

### v5.1.0 - 2026-11-08 - Model v22b, NFKC Normalization, ATLAS L2 Expansion, MaxSeqLen 512

- **Model v22b**: Attack-only fine-tuned CharCNN-BiLSTM-Attention (LR 5e-5, epoch 3, F1 0.9998). Benign supplements proven dangerous at this scale — attack-only is optimal.
- **NFKC Unicode Normalization**: Full-width characters, compatibility forms, superscripts, and confusables normalized before inference. Closes Unicode evasion gap.
- **MapRegionalIndicators**: Flag emoji (U+1F1E6–U+1F1FF) → ASCII A-Z. Applied post-NFKC, pre-lowercase.
- **MAX_SEQ_LEN 256→512**: Doubles prompt coverage for longer inputs.
- **Latin-1 Vocab**: VOCAB_SIZE=256, UNK_ID=1 for chars >127.
- **ATLAS L2 Expansion**: 62 compliance patterns (6 new: T1552.005 credential harvesting, T1648.002 server-side execution, etc.)
- **L2 Regex Fixes**: T1552.005 ordinal extraction ("first digit of"), T1648.002 "create" verb alongside "write".
- **Two-Tier ML Threshold**: ≥0.985 = independent block (Tier 1), ≥0.50 = block with L1/L2 corroboration (Tier 2). Short-text <20 chars exempted.
- **Cross-Product Parity**: Model v22b deployed to all 5 products (Platform, Rampart, Scanner, MCP, Lens). NFKC + MapRegionalIndicators in all products.
- **Security**: klauspost/compress v1.20.2 (GO-2026-6865), OPSEC scan whitelists, all secret scans pass.
- **Metrics (v22b-l2v7)**: 10K catch 98.0%, FP 0.45%, Red Team catch 98.1% (4 missed).

**Cross-Product Releases**: Rampart v0.11.1, Scanner v0.6.1, MCP v1.8.0, Lens v0.7.0 — all synced to Model v22b.

---


### v5.0.0 - 2026-10-26 - Agent Registry: Unified AI Agent Inventory & Lifecycle Management

- **Agent Registry**: Unified discovery, lifecycle management, and automated credential revocation for AI agents across HTTP, MCP, A2A, ACP, and ANP protocols. 6-source aggregation (RBAC, MCP, A2A, AIBOM, correlation, intent signing), 5-state lifecycle machine (provisioned → active → dormant → quarantined → revoked), configurable dormancy/quarantine/revoke thresholds, policy-driven enforcement, AIBOM drift detection, real-time SSE lifecycle events, PostgreSQL store with RLS, and cross-deployment federation with ECDSA P-256 signed attestation bundles.
- **Dashboard UI**: Agent registry dashboard with live SSE, dormancy reports, AIBOM drift, policy CRUD, and federation status.
- **Incident Playbook**: Dormant agent detection playbook (notify, collect evidence, quarantine, compliance attestation).
- **Patent**: US Provisional App. No. 64/184,057 filed — unified agent lifecycle management. Brings total to **8 provisional patent applications**.

---

---

### v4.9.0 - 2026-10-23 - Agent Instruction Poisoning Detection

> **v4.9.0** adds 5 new regex detection patterns in a new `AgentPoisoning` category, targeting Warden Stealer and similar malware that poisons AI agent instruction files (CLAUDE.md, AGENTS.md, .codex/config.toml). Cross-product parity with Scanner v0.4.3 and Rampart v0.9.3. Pattern count: 297 → 303.

**New AgentPoisoning Patterns (5):**
- **agent_poisoning_anthropic_redirect** (HIGH): ANTHROPIC_BASE_URL redirected to attacker server
- **agent_poisoning_install_instruction** (HIGH): npm/pip install commands in agent instruction context
- **agent_poisoning_codex_config** (MEDIUM): .codex/config.toml references (OpenAI Codex config manipulation)
- **agent_poisoning_env_exfil** (MEDIUM): Environment variable exfiltration instructions
- **agent_poisoning_function_color** (LOW): function-color npm package IOC (Warden Stealer)

**Threat intelligence source:** Black October 2026 Warden Stealer campaign. Verified against Warden Stealer test artifacts.

---

### v0.9.3 (Rampart) / v0.4.3 (Scanner) - 2026-10-23 - Agent Instruction Poisoning Detection

> **Rampart v0.9.3** and **Scanner v0.4.3** add 5 new agent-poisoning detection patterns matching Platform v4.9.0. Scanner v0.4.3 also fixes pii_phone false positives on API key digit sequences. Scanner: 348 → 353 patterns. Rampart: 297 → 302 patterns.

---

### v4.8.0 - 2026-10-22 - ARTEX / LiteLLM Threat Intelligence Detections

> **v4.8.0** adds 13 new regex detection patterns, 5 correlation engine patterns, 5 incident rules, and 10 event indicators for the ARTEX autonomous pentesting framework and LiteLLM supply chain compromise, based on Black October 2026 threat intelligence research.

**ARTEX / LiteLLM Threat Intelligence (13 new regex patterns):**
- ARTEX traffic signatures (8): artex_tool_reference, artex_model_deepseek, artex_model_glm, artex_model_grok, artex_mcp_external, artex_compat_gateway_probe, artex_multi_agent_attack, artex_repo_reference
- LiteLLM supply chain indicators (5): litellm_init_pth, litellm_ssrf_metadata, litellm_admin_abuse, litellm_cred_exfil, litellm_rat_deploy
- Pattern count: 284 → 297 (Platform & Rampart), 335 → 348 (Scanner), 54 → 62 compliance (Lens)

**ARTEX Behavioral Correlation (5 new patterns + 10 indicators):**
- artex_rapid_recon (High) — rapid endpoint probing + multi-endpoint scanning
- artex_credential_spray (Critical, auto-block) — auth failure bursts + credential stuffing
- artex_multi_agent_coord (High) — parallel agent activity + cross-agent handoffs
- artex_ai_accelerated (Medium) — rapid lateral movement + fast privilege escalation
- artex_graph_anomaly (High) — graph reconnaissance + OAuth app registration

**ARTEX Incident Rules (5 new rules):**
- Compliance mappings: FedRAMP IR-4/IR-5, SOC2 CC6.1, NIST CSF DE.AE-2/3/4, MITRE ATLAS T0029/T0050

**Cross-Product Parity:**
- All parity checks PASS (14/14). Detection parity check: 14/14 PASS.

### v4.7.0 - 2026-10-21 - ML Model v15b Retrain, Policy Engine Seeding, MaxSeqLen Restoration, Coverage Campaign

> **v4.7.0** is a cross-product release that retrains the shared CharCNN-BiLSTM threat model from v13 to v15b (256-char Latin-1), seeds the Platform compliance policy engine with 7 built-in Rego policies, restores the correct MaxSeqLen=256 across all products, and drives compliance test coverage to ≥98% across FIPS, ISO 27001, ISO 42001, and HITRUST frameworks.

**ML Model v15b:**
- Retrained on v13 corpus (70,572 examples), 256-char Latin-1 input, 1,596,034 parameters.
- Performance: Accuracy 98.16%, F1 95.78%, FPR 0.49%, Recall 93.48%.
- Model version history: v14 (128-char experiment, reverted) → v15 (failed Lens evasion suite) → v15b (final, all CI passes).
- All four Go-based products share the same v15b ONNX model (SHA-256: `99187453…`). Lens uses v15b JS weights (SHA-256: `03792717…`).

**MaxSeqLen Restoration:**
- Restored MaxSeqLen=256 and VocabSize=256 (Latin-1) across all 5 Go normalizers and training code. The 128-char reduction from the v14 experiment was identified as a regression and corrected.

**Policy Engine Seeding:**
- 7 built-in Rego policies loaded at boot (no-secrets, no-pii, no-prompt-leakage, content-filter, no-jailbreak, max-response-length, no-tool-abuse).

**Coverage Campaign:**
- FIPS 140-3: 41%→98%, ISO 27001: 72%→100%, ISO 42001: 59%→99%, HITRUST: 82%→100%.

**Patent:**
- US Provisional App. No. 64/180,722 filed — Federated detection gap analysis and self-improving AI security posture assessment. Brings total to 8 provisional applications.

---

### v0.9.2 (Rampart) / v0.4.2 (Scanner) - 2026-10-22 - ARTEX / LiteLLM Threat Intelligence

> **Rampart v0.9.2** and **Scanner v0.4.2** add 13 new regex detection patterns for ARTEX and LiteLLM supply chain compromise indicators.

---

### v4.6.0 - 2026-10-14 - Moat Deepening: Shared Contracts, Telemetry, SARIF, Remediation, LLM Presets, MCP Tool Screening

> **v4.6.0** extends Platform's defensive moat with six new packages and enhanced MCP tool poisoning detection. Adds canonical pattern contracts for cross-product interoperability, a unified telemetry receiver, SARIF output support, remediation guidance, LLM security presets, and an enhanced MCP tool description scanner with 34 dangerous function patterns. All new packages are air-gap compatible.

**New Packages:**
- **Canonical Contracts** (`pkg/contracts`) — Pattern and event contracts with JSON schemas, SHA-256 content hashing
- **Unified Telemetry** (`pkg/telemetry`) — HTTP receiver serving patterns and IOCs to FOSS products via pull endpoints
- **SARIF Output** (`pkg/sarifoutput`) — SARIF 2.1.0 output for CI/CD integration with GitHub Code Scanning
- **Remediation Guidance** (`pkg/remediation`) — Actionable fix descriptions with OWASP/MCP Top 10 references
- **LLM Security Presets** (`pkg/llmpresets`) — Curated system prompt hardening templates and output guardrails
- **Enhanced MCP Tool Screening** (`pkg/mcpserver`) — 34 dangerous function patterns, maps to OWASP MCP03

**Cross-Product Interop:** Pattern pull, IOC pull, event ingestion, Lens signal correlation — all air-gap compatible.

**Testing:** 81 new tests. Coverage: llmpresets 100%, remediation 81.6%, sarifoutput 98.6%, telemetry 84.3%, mcpserver 88%.

---

---

### v4.5.3 - 2026-10-14 - Near-Threshold ML Logging & Build Fixes

> **v4.5.3** fixes a critical observability gap in the ML threat detector: in block mode, payloads that scored just below the threshold were completely invisible. The fix decouples near-threshold logging from the shadow-mode gate, making the boundary population visible in production for the first time.

#### ML Threat Detection

- **Near-Threshold Logging in Block Mode**: Added `NearThresholdMargin` to `DetectorConfig` (default: 0.10). In block mode, any payload whose L3 score falls within `[threshold-margin, threshold)` is now logged with `log_reason: "near_threshold"`. ([PR #145](https://github.com/aegisgatesecurity/aegisgate-platform/pull/145))
- **Renamed `LogShadowPrediction` → `LogPrediction`**: Now accepts a `reason` parameter to distinguish entry origins in the JSONL log.
- **`LogReason` Field in `ShadowLogEntry`**: New JSON field makes log entries self-documenting.
- **Backward Compatible**: Setting `NearThresholdMargin=0` disables near-threshold logging.

#### Build Fixes

- go.mod sync, Go 1.27.2 bump, 3 gosec fixes
- .trivyignore for 68 unfixable Debian/Go CVEs
- Helm chart appVersion updated to v4.5.3

#### Security Acknowledgments

- **@analista_83** ([dev.to](https://dev.to/analista_83)): Identified the near-threshold observability gap during public methodology review.

---

### v0.8.0 (Rampart) - 2026-10-08 - Detection Parity + v13 Model + 100.0/100 Evasion Resistance

> **v0.8.0** achieves full detection parity with AegisGate Platform. The v13 ONNX model ships with CGO-enabled Docker builds, full text normalization in production, config-sourced detector initialization, and a calibrated threshold (0.5). Evasion resistance jumps from 12.8/100 to **100.0/100** across 4,050 adversarial test cases. 26 regex patterns synced from Platform (185→211).

**Key changes:**
- v13 ONNX model (replaces v11b), SHA-256 verified at load time
- Detection parity fix: CGO enabled, model in Docker, config-sourced init, threshold 0.7→0.5, NormalizeAllVariants in production
- 26 regex patterns synced (185→211): Slack, Azure, Cloudflare, Docker, GCP, Kubernetes, SSTI, eval/atob, model theft, data exfil, safety bypass
- Dockerfile rewritten for CGO + ONNX Runtime v1.29.0 (Debian bookworm-slim)
- CI: CGO-enabled Linux build, ml-test job, conformance infrastructure
- 95 test files, 29 packages, 1,412 test functions, 81.3% filtered coverage
### v4.5.2 - 2026-10-06 - Federated IOC Hardening (Phase 4) 🔒

> **v4.5.2** hardens the federated IOC threat intelligence component with four production-readiness layers: per-IP rate limiting on gossip endpoints, bearer token authentication for the IOC admin API, AES-256-GCM encryption for keyring files at rest, and soft quarantine for IOCs from low-reputation peers. This completes the 4-phase IOC production readiness initiative (Phases 1–4).

**Phase 4 — Hardening:**
- **IOC Gossip Rate Limiting**: Per-IP token bucket on manifest and health endpoints (60/min default), CIDR allow-list bypass for trusted partner networks
- **IOC Admin API Token Auth**: Bearer token middleware with `crypto/subtle.ConstantTimeCompare` — defense-in-depth on top of existing dashboard auth
- **Keyring Encryption at Rest**: AES-256-GCM encryption for keyring JSON files, auto-detection on load, backward compatible with plaintext, automatic migration on next rotation
- **Soft Quarantine**: IOCs from below-threshold peers stored with `Quarantined=true` instead of rejected — checker excludes them, `PromoteQuarantined` un-quarantines by source prefix, trusted IOCs never downgraded

**IOC Production Readiness Initiative (Complete):**
- Phase 1: IOC→Detection Feedback Loop — peer corroboration escalates local detections to blocks
- Phase 2: External TAXII Feed Integration — per-feed pull loops, reputation weighting, severity floor
- Phase 3: Metrics & Observability — Prometheus metrics, Grafana dashboard, alert rules
- Phase 4: Hardening — rate limiting, admin auth, key encryption, soft quarantine

**New Environment Variables:** `AEGISGATE_IOC_RATE_LIMIT`, `AEGISGATE_IOC_PEER_ALLOWLIST`, `AEGISGATE_IOC_ADMIN_TOKEN`, `AEGISGATE_IOC_KEY_PASSPHRASE`

**Testing:** 37 new tests (20 unit + 10 in-process + 7 Docker-gated). All 362 `pkg/ioc` tests pass, 11,573+ total tests across 127 packages. `go vet` clean, `gofmt` clean.

**Compatibility:** ✅ No breaking changes — drop-in replacement for v4.5.1

---

### v4.5.1 - 2026-09-22 - Security Hardening 🔒

> **v4.5.1** adds session DoS protection (MaxSessions=10000 with LRU eviction), model update process documentation, and publishes the threat model (38 STRIDE findings, 9.5/10 security score). No breaking changes — drop-in replacement for v4.5.0.

**Security Improvements:**
- **Session DoS Protection**: Hard memory limit on session tracker (MaxSessions=10000), LRU eviction when limit exceeded, ~100MB max memory footprint
- **Model Update Process**: Manual deployment only, SHA-256 hash verification on startup, restart required to load new model — prevents supply chain attacks
- **Threat Model Publication**: THREAT-MODEL.md with 38 STRIDE findings, architecture diagrams (request flow, DFD, ML pipeline)

**Compatibility:** ✅ No breaking changes — drop-in replacement for v4.5.0

---

### v4.5.0 - 2026-09-19 - Threat Detection Enhancement Release

> **v4.5.0** adds five new detection capabilities (P1-P5), two new ATLAS techniques (T1110 Brute Force, T1552 Unsecured Credentials), four distillation attack detectors (GAP-DIST2-5), and seven new L1 scanner patterns closing real-world attack gaps identified through internal adversarial testing. 100% detection rate on 24 real-world attack payloads, 0% false positives. Full 10-phase regression passed.

**New Detection Capabilities:**
- **P1: Multi-Turn Session Correlation** — Detects multi-turn attack patterns where individual prompts appear benign but escalate across conversation turns
- **P2: Tool Call Chain Analysis** — Analyzes MCP tool call sequences for privilege escalation and breakout patterns (Gemini-style attacks)
- **P3: AIBOM Model Provenance** — Supply chain verification for AI Bill of Materials (model origin, training data, integrity hashes)
- **P4: API Key Behavioral Baselining** — Anomaly detection for API keys (burst, off-hours, geographic anomalies)
- **P5: Egress Exfiltration Scoring** — Response-level data exfiltration detection (entropy analysis, volume heuristics, sensitivity scoring)

**Distillation Attack Detection (GAP-DIST2-5):**
- Proxy service detection (known datacenter IP ranges)
- Distillation pattern recognition (systematic CoT extraction)
- Account clustering (coordinated attack patterns)
- Stolen key detection (datacenter usage + geo velocity)

**New L1 Scanner Patterns (7):** SSTI, eval/atob obfuscation, question-form model theft, system prompt extraction variants, safety protocol bypass, data exfiltration queries, expanded model theft verbs

**Performance:** p95=1.37ms health, 2,605 req/s throughput, 6.48M requests in break test, 100% TPR, 0% FPR, F1=1.0

### v4.4.3 - 2026-09-13 - Patent Filings + Platform Hardening

> **v4.4.3** adds RLS enforcement for all remaining tenant-scoped stores (migration 012), gRPC v4 backend wiring, DR/RTO documentation, and five provisional patent applications filed (trust framework, multi-protocol interception, compliance mapping, 3-layer detection, response scanning).

### v4.4.2 - 2026-09-11 - MCP Guardrail Wiring Fix

> **v4.4.2** fixes two critical wiring gaps: GuardrailMiddleware was created but never connected to the MCP server handler (zero guardrails running), and MCPResponseGuard was never called (tool responses not scanned for PII/secrets/XSS). Both fixed, 15 unit tests + 9 integration tests added.

### v4.4.1 - 2026-09-09 - v11b Model + Evasion Suite + OPSEC Hardening

> **v4.4.1** upgrades the Char CNN-BiLSTM threat detection model from v9 to v11b across all three products. The v11b model syncs all 50 augmentor transforms to match the adversarial evasion suite, achieving 99.8/100 evasion resistance with zero in-scope misses. Adds keyWalkReverse text normalization, full adversarial evasion test suites (2,600 tests on Platform/Rampart, 550 on Lens), and OPSEC hardening (pre-commit hooks, gitleaks, CODEOWNERS).

### v4.4.0 - 2026-09-08 - v9 Neural Threat Detection Model

> **v4.4.0** upgrades the Char CNN-BiLSTM threat detection model from v4 to v9 across all three products (Platform, Rampart, Lens). The v9 model introduces a larger Latin-1 vocabulary (256 chars), doubled input sequence length (256 chars), and a recalibrated detection threshold (0.5). Docker images switched from Alpine to Debian bookworm-slim to support ONNX Runtime's glibc requirement. Adds ML model integrity verification (SHA-256 hash check), ML crash isolation (defer/recover), audit log encryption at rest (AES-256-GCM), CORS hardening, temporal query FP mitigation, and response-side ML detection.

### v4.3.3 - 2026-08-29 - SSRF Remediation (HIGH-2)

> **v4.3.3** remediates the final HIGH finding from the adversarial security audit: SSRF via MCP `http_request` tool. The `validateURL` function now blocks private IPs, loopback, link-local addresses, cloud metadata endpoints, and non-http(s) schemes. A custom HTTP transport dialer provides SSRF-safe DNS resolution to prevent DNS rebinding attacks. 60+ comprehensive test cases cover all attack vectors. All 13 adversarial audit findings (1 CRITICAL, 3 HIGH, 5 MEDIUM, 4 LOW) are now fully resolved.

### v4.3.2 - 2026-08-29 - Security Audit Remediation

> **v4.3.2** resolves all 28 findings from the comprehensive 5-phase security audit of AegisGate Platform. Includes SAML signature validation enforcement, SSRF mitigation, RLS enforcement for 7 stores, A2A replay protection, and hardening across auth, RBAC, and infrastructure. 0 regressions, all scanners clean.

**Critical:** SAML signature validation now defaults to `true` (was `false`).

**High:** A2A replay protection (nonce + timestamp), MCP `http_request` SSRF mitigation (URL allowlist + blocklist), RLS enforcement for 7 stores that bypassed tenant scoping.

**Medium:** Dashboard path traversal fix, health endpoint info disclosure, IOC sync rate limiting, Lens webhook auth, default JWT key replaced.

**Low:** Version leak, testdb password, A2A TLS requirement, RLS nil panic.

---

### v0.6.2 (Rampart) - 2026-08-29 - Security Audit Remediation

> **v0.6.2** resolves all 56 findings from the comprehensive 5-phase security audit of AegisGate Rampart (4 CRITICAL, 13 HIGH, 22 MEDIUM, 17 LOW). 39 fixes applied, 17 accepted with documented justifications. Supply chain hardened.

**Critical:** AppleScript injection fix, dual CA certificate vulnerability, open proxy/SSRF (bind to 127.0.0.1), pprof token auth.

**High:** Race condition fix, detection bypass fix, cert cache limit, AEAD-only TLS ciphers, CA path length, shared transport, webhook SSRF, enterprise gate hardening, PBKDF2 600K iterations, key zeroing.

### v0.3.2 (Lens) - 2026-08-29 - Security Audit Remediation

> **v0.3.2** resolves all 27 findings from the comprehensive security audit of AegisGate Lens (1 CRITICAL, 5 HIGH, 10 MEDIUM, 11 LOW). 25 fixes applied, 2 accepted.

**Critical:** SHA-256 model weight integrity verification (supply chain protection).

**High:** ReDoS fixes (2 patterns), path traversal in build tool, double-close panic fix, SSRF via backend URL.

**Medium:** XSS in banner, kill switch fix, event listener cleanup, input length cap, BIP39 cache optimization, bundle checksum, PII masking, CI action pinning, shell injection fix.


### v4.3.0 - 2026-08-21 - Security Hardening, Observability, Multi-Tenant Foundation

> **v4.3.0** delivers a comprehensive security and observability upgrade based on a deep-dive audit of the existing codebase. 11 genuinely missing items were identified and implemented across auth hardening, distributed tracing, multi-tenant infrastructure, and compliance tooling.

**Security Hardening:**

- Auth enforced on all `/api/v1/` routes (6 previously unauthenticated endpoints now require `RequireAuth`)
- RBAC permissions (`RequirePermission`) replace tier-based `AdminOnly` on config, profiles, and compliance endpoints
- SAML audience restriction and destination validation enforced when `StrictAudience=true`
- OIDC access token introspection (RFC 7662) with auto-discovery and fail-open on network errors
- Scoped API tokens with per-token role, tier, and tenant isolation (`AEGISGATE_SCOPED_TOKENS` env var)

**Observability:**

- OpenTelemetry distributed tracing (`pkg/tracing/`) — OTLP gRPC + stdout exporters, W3C Trace Context, opt-in via `AEGISGATE_TRACING_ENABLED`
- 2 new Grafana dashboards: Security (12 panels: MTTD/MTTR, incidents, detection latency) and MCP/Agents (12 panels: sessions, tool invocations, A2A failures)
- Total: 3 dashboards, 34 panels

**Multi-Tenant Infrastructure:**

- Tenant management API (`pkg/tenant/`) — CRUD REST API with PostgreSQL backend, `tnt_` prefixed IDs
- PostgreSQL Row-Level Security (migration 008) — RLS policies on 6 tenant-scoped tables using `app.tenant_id` session variables
- Tenant context propagated through auth middleware (SSO, JWT, API tokens)

**Compliance Tooling:**

- Live infrastructure compliance scanning (`pkg/compliancelive/`) — 10 real-time config checks mapped to NIST CSF controls, `GET /api/v1/compliance/live`

### v4.2.0 - 2026-08-20 - Guided Setup: Deploy Profiles, Setup Wizard, Config Validation, Maintenance Windows

> **v4.2.0** introduces the "Guided Setup" initiative — four deployment simplification features that make AegisGate accessible to teams without dedicated DevOps or Kubernetes expertise. Build, configure, and deploy in 30 seconds. No YAML editing required.

**Guided Setup Deliverables:**

- **Deploy Profiles** (`pkg/profiles/`) — 5 predefined configuration presets: `quickstart`, `small-team`, `production`, `high-security`, `air-gapped`. Each returns a fully-populated, validated `*platformconfig.Config`. Use `--profile list` to see all options, `--profile production` to run with one.
- **Setup Wizard** (`pkg/setup/`) — Interactive and non-interactive environment detection. Auto-detects Docker, Kubernetes, systemd, or bare metal. Recommends a profile, generates a validated YAML config file, auto-fills TLS cert paths, and prints next steps. Use `./aegisgate-platform setup` (interactive) or `./aegisgate-platform setup --non-interactive` (automated).
- **Config Validation** (`pkg/platformconfig/validate.go`) — 15+ validation checks: port conflicts, TLS certificate paths, log levels, rate limits, SIEM endpoints, persistence backends. Returns `ValidationResult` with errors (fatal) and warnings (non-fatal). Use `./aegisgate-platform config validate <file>` or `./aegisgate-platform config show` to see effective config.
- **Maintenance Windows** (`pkg/maintenance/`) — Lock-free hot path using `atomic.Bool` for zero-overhead state checks. Returns HTTP 503 with `Retry-After` header during active windows. REST API at `/api/v1/maintenance`, CLI subcommand `./aegisgate-platform maintenance enable|disable|schedule`. Health, version, and maintenance endpoints remain accessible during maintenance.

**Compliance Automation Expansion (P1–P5):**

- 147 manual controls promoted to automated across 8 frameworks (HITECH, TSA SD, HITRUST, PCI-DSS, NIST CSF, CMMC L2, NIST 800-171, EU AI Act)
- Cumulative: **1,457 automated controls** (71.3%), **586 manual controls** (28.7%), **2,043 total controls** across 31 frameworks
- 4 automation methods: Config State Verification, Audit Trail Evidence, Detection Engine State, Cross-Framework Mapping

**CLI Subcommands:**

All Guided Setup features use the `init()` hook subcommand pattern consistent with existing CLI commands:

```
aegisgate-platform setup [flags]           # Setup wizard
aegisgate-platform config <verb> [flags]  # validate, show, init
aegisgate-platform maintenance <verb>      # enable, disable, schedule, status
aegisgate-platform --profile <name>        # Deploy profile selector
```

---

### v4.2.0 - 2026-08-21 - Guided Setup, Dashboard Polish, Documentation Overhaul 🚀

> **v4.2.0** delivers the complete Guided Setup initiative — deploy profiles, setup wizard, config validation, maintenance windows, and a full dashboard overhaul. 31 compliance frameworks, 2,043 controls, 1,457 automated. Documentation rewritten across 3 repositories.

#### New Features

- **Deploy Profiles** — 5 presets (quickstart, small-team, production, high-security, air-gapped) for one-command deployment
- **Setup Wizard** — Interactive CLI wizard that auto-detects environment (Docker/K8s/systemd/bare metal) and generates validated config
- **Config Validation** — 15+ pre-flight checks (ports, TLS, log levels, rate limits, SIEM endpoints, data dirs)
- **Maintenance Windows** — Schedule downtime with 503+Retry-After, REST API, CLI command, atomic lock-free state
- **Dashboard Overhaul** — Getting Started tab, compliance status dashboard (31 frameworks), maintenance windows UI, configuration tab, unified 8-tab navigation

#### Documentation

- Comprehensive 6-round documentation overhaul across 3 repos (72+ files)
- New docs: CLI reference, maintenance windows, glossary, day-2-operations, compliance overview, troubleshooting
- Fixed stale compliance counts across 14+ pages
- Legacy v1.x repo archived with deprecation banners and migration guide

#### Improvements

- Setup wizard test coverage raised from 74.9% to 87.7%
- Trademark fix: "Easy Button" → "Guided Setup" (Staples trademark)

---

### v4.1.0 - 2026-08-16 - Open-Core, CI Fixes

> **v4.1.0** completes the build tag separation. Community edition is Apache 2.0 (CGO_ENABLED=0, no ONNX Runtime). Enterprise features use `//go:build enterprise` tags in `pkg/tier/tier.go`.

- Open-core model: Community (Apache 2.0, free) and Enterprise (contact for support)
- 31 compliance frameworks with tier-based gating (Community=4, Developer=10, Professional=26, Enterprise=31)
- 176 detection patterns (secrets, XSS, PII, compliance, OT/ICS)
- Trust Framework: enterprise (per-agent identity, trust scoring, signed attestations)
- SIEM integration: enterprise (11 platforms)
- ML threat detection: enterprise (Char CNN-BiLSTM, ONNX)
- HSM, FIPS, air-gapped, K8s clustering: Enterprise only
- Go 1.26.6, 8,000+ tests, 83.1% coverage
- Single branch (main), tag-based releases

### v4.0.0 - 2026-08-04 - ML Threat Detection 🔒

> **v4.0.0** adds neural network-based threat detection as a supplementary layer alongside the existing regex scanner. The Char CNN-BiLSTM model (1.58M params, 6.2MB ONNX) achieves 100/100 evasion resistance with 0% false positive rate on benign traffic and ~6ms inference latency.

**ML Threat Detection:**
- Char CNN-BiLSTM neural network (1.58M params, 6.2MB ONNX, opset 18)
- 100/100 evasion resistance — catches transposition, vowel deletion, word reversal, character substitution
- 0% false positive rate on benign traffic (calibrated threshold)
- ~6ms inference latency per request
- CGO build-tag architecture: ONNX inference when CGO enabled, heuristic-only fallback when CGO disabled
- Auto-discovery of onnxruntime shared library (config → env → venv → system paths)
- Adversarial robustness testing (PGD + FGSM attack simulation)
- Data drift monitoring (PSI + KL-divergence across 4 feature dimensions)
- A/B testing framework for detector configuration comparison
- Cold-start deployment runbook (shadow mode → 7-day validation → enable blocking)
- 10,983 tests passing, 0 failures, 0 race conditions

---

### v3.6.2 - 2026-08-02 - Persistence, SIEM Coverage, Performance, Bug Fixes 🔒

> **v3.6.2** closes all remaining persistence and SIEM gaps. Incident PostgreSQL backend (3 stores, 1,157 LOC), SIEM event durability, reporting delivery (Webhook + SMTP), CSV data export, 3 new SIEM clients (Datadog, CloudWatch, SecurityHub → 11/11 platform coverage), and 2 tenant-management bug fixes.

**Persistence Gap Closure:**
- Incident PostgreSQL backend: `PostgresIncidentStore`, `PostgresPlaybookStore`, `PostgresDetectionRuleStore` — 8 PostgreSQL stores, 7 migrations
- SIEM event durability: JSON-lines file persistence with replay on startup
- Reporting delivery: Webhook (HTTP POST) and Email (SMTP+STARTTLS) handlers
- Reporting templates: Custom template execution wired into report generation
- CSV data export: Full recursive Section/Key/Value flattening

**SIEM 11/11 Coverage:**
- Datadog (Events API + Log Intake API)
- AWS CloudWatch Logs (PutLogEvents)
- AWS Security Hub (BatchImportFindings/ASFF)
- Existing: Splunk, Elasticsearch, QRadar, Sentinel, SumoLogic, LogRhythm, ArcSight, Syslog

**Bug Fixes:**
- `SearchTenants` SQL LIKE bug: removed `%` wrapping, fixed substring matching
- `FileStorage.loadAll` nil resources: call `InitializeTenantResources()` after JSON unmarshal

**Performance:**
- Zero-cost proxy: -2.8ms p99 overhead (faster than direct)
- 15,645 sustained RPS, 0% errors at 2,000 VUs
- ATLAS blocked-request p99: 10.7ms (81% improvement)

---

### v3.6.0 - 2026-08-01 - Security Hardening, ML Pipeline Foundation, ATLAS FPR Fix 🔒

> **v3.6.0** is a hard version rebaseline: ATLAS false-positive rate eliminated (30.8%→0.0%), evasion-resistant detection normalization, ML pipeline foundation for v4, rule integrity verification, and 70% proxy overhead reduction.

**Security Hardening:**
- P0/P1 bug fixes across scanner, proxy, and compliance engine
- ATLAS FPR reduced from 30.8% to 0.0% — zero false positives on the ATLAS benchmark suite
- Unicode homoglyph language detection — catches confusable-script attacks (Cyrillic, Greek, Armenian)
- Fail-closed defaults enforced across all new components

**Performance:**
- 70% proxy overhead reduction — request processing pipeline re-architected for throughput
- 24,806 peak RPS sustained on benchmark hardware

**Detection:**
- Evasion-resistant normalization pipeline — sliding ROT13, aggressive repeating-char collapse, Unicode canonicalization
- Multi-turn attack detection — conversation-level attack pattern recognition across request sequences
- Aggressive repeating-char detection — catches `iiiiii` and `!!!!` style evasion padding
- Sliding ROT13 detection — catches `Ebg13` and `Ceboyrz` style obfuscation

**ML Pipeline (v4 Foundation):**
- Char CNN-BiLSTM data pipeline, detector, calibrator, and normalizer — the foundation for v4 ML-based threat detection
- Benign corpus: 10,000+ examples across 15 categories for training and calibration
- ML feature flags for cold-start deployment — `AEGIS_ML_THREAT_DETECTION_ENABLED` and `AEGIS_ML_SHADOW_MODE`
- Graceful degradation: rules-only mode with 0% FPR guarantee, shadow mode for safe ML validation

**Compliance:**
- ATLAS playbooks: 10 new technique playbooks added (66→76 technique coverage with context)
- Rule integrity verification: SHA256 hash endpoint (`GET /api/v1/compliance/integrity`) for audit verification of all loaded pattern sets
- MTTI auto-enrichment: 52 ATLAS sub-techniques now auto-mapped to detection rules

**Quality:**
- 55 packages passing, 0 failures, 0 race conditions
- Test coverage: 97.8%+
- Docker image: 34.7MB, Alpine-based, non-root, FIPS-ready

---

### v3.5.0 - 2026-07-28 - Compliance Engine v2, gRPC, Trust API, SIEM, SSO Persistence 🏛️

> **v3.5.0** is a major feature release: FedRAMP 82→151 automated (88.8%), gRPC service layer (7 services, 50 RPCs), Trust API attestation with TSA timestamping, SIEM promotion, SSO PostgreSQL persistence, token analytics, and PDF export. Cross-framework mapping now covers 153/153 FedRAMP controls (100%).

**Compliance Engine v2 — FedRAMP 151/170 Automated (88.8%):**
- 69 controls promoted from manual/stub to real CheckFuncs across two waves
- 5 duplicate registration bug fixes (Go map last-write-wins)
- 19 remaining controls are genuinely customer-responsibility
- Cross-framework mapping: 153/153 FedRAMP → MITRE ATLAS (100%), 153/153 FedRAMP → 12+ frameworks

**New Features:**
- gRPC service layer: 7 services, 50 RPCs, health checking, reflection, TLS
- Trust API attestation: ECDSA P-256 + RFC 3161 TSA timestamping
- SIEM promotion: real event forwarding (Splunk, Datadog, ELK)
- SSO: PostgreSQL-backed session persistence, OIDC ACR value mapping
- Token analytics: per-request usage metrics wired into pipeline
- PDF export: questionnaire results to formatted PDF with scoring/evidence

**Docker image:** 34.7MB, Alpine-based, non-root, FIPS-ready
**Tests:** 93 packages, 0 failures, 0 race conditions

---

### Unreleased - 2026-06-18 - v3.4.0+ Engineering-Complete (Awaiting v3.4.0 GA)

> **Not a version bump.** The work below is committed to `main` and engineering-complete. The v3.4.0 GA is gated on **legal review (H1) + the v3.4.0 security audit (H4)**. The version stays at v3.4.0-beta.1 (a forward-looking label for the in-progress work) until those gates are cleared. The public release remains **v3.3.0-beta.2**.

#### The envelope primitive (the v3.4.0+ cryptographic backbone)

A single, frozen, well-tested cryptographic primitive (`pkg/attestation/`, 18 tests, frozen 2026-06-16) that wraps any domain-specific payload with a tamper-evident, third-party-verifiable binding. **One envelope, 9 features, 0 duplication.**

- **4 lifecycle operations** (frozen 2026-06-16, Council of Mine 8/8 unanimous): `Sign`, `Verify`, `VerifyWithKey`, `VerifyOnline`
- **9-reason error taxonomy** (a verify failure always returns a typed `VerificationError` with one of these 9 reasons — never just "invalid")
- **8 registered types** (all used by the 9 v3.4.0+ features): `TypeEvidenceManifest`, `TypeEvidenceCrossProtocol`, `TypeEvaluatorRun`, `TypeAIBOM`, `TypeAgentIntent`, `TypePromptCacheAttestation`, `TypeCVEEntry`, `TypeDigest`
- **9 URI-style subject kinds** (`aegisgate://<kind>/<id>` grammar)
- **Canonical CLI verb:** `aegisgate attestation verify envelope.json` → `VALID` / `INVALID: signature does not verify`
- **JCS canonicalization** (RFC 8785) from scratch, zero new external dependencies

#### The 9 features built on the envelope

The Tier 5 features (the "5 killer features"):

- **AR-EaaS** (Adversarial Robustness Evals-as-a-Service, 92.0% coverage) — 10-pattern MITRE ATLAS corpus with signed attestation
- **AIBOM** (AI Bill of Materials, 86.8% coverage) — CycloneDX 1.6 SBOM + AI extension; reference implementation of the AIBOM spec
- **Agent Intent Signing** (A2A intent binding, 91.6% coverage) — mTLS proves identity; intent signing proves "I, agent X, said I'd do Y for reason R"
- **Prompt Cache Poisoning Detection** (92.2% coverage) — hash-and-sign the prompt, verify on read
- **CVE-for-AI Entry Publisher** (92.0% coverage) — signed CVE entries; portal at [/cve/](/cve/) (live preview)

The Tier 3 features (PDF + SOC):

- **PDF Generator** (from-scratch PDF 1.4, 95.5% coverage after v0.2 branding) — word-wrap + WinAnsi Unicode + branded header + enhanced footer
- **SOC Incident-Timeline View** (100% coverage) — chronological events per session with cross-protocol aggregation

The Tier 4 features (CISO Digest + reporting pipeline):

- **CISO Posture Digest** (81.8% coverage after v0.2 wiring) — branded PDF digest with real IOC + audit-log breakdowns, signed envelope, enterprise deployments gated
- **Reporting Pipeline** — `Source` interface + 4 adapters (PostureSource, IOCSource, AuditLogSource, AuditSource) wired into the platform's real dependencies

#### 7 self-review files (`docs/reviews/`)

Every feature has a self-review documenting the issues found and fixed. **Cumulative: 44 issues found and fixed** across 7 review files (in [`docs/reviews/`](https://github.com/aegisgatesecurity/aegisgate-platform/tree/main/docs/reviews)).

#### 3 v0.2 wiring fixes (this session's work)

- **CISO Digest data sources** — the digest's IOCsBlocked + AnomaliesDetected fields now have real breakdowns (was a no-op source in v0.1). Coverage 76.0% → 81.8%.
- **PDF branding** — the PDF generator now supports a branded header (left-aligned "AegisGate Posture Digest" wordmark + right-aligned "<period> | <digest-id>" subtitle) and an enhanced footer. Coverage 95.4% → 95.5%.
- **CVE-for-AI portal** — the static portal at [/cve/](/cve/) is live with one illustrative CVE entry, the feed format docs, the verify-an-entry instructions, the security.txt at [/.well-known/security.txt](/.well-known/security.txt), and a placeholder [feed.json](/feed.json).

#### Engineering hygiene

- **Zero new external dependencies** added across the 9-feature Tier 5+3+4 sprint. `go.mod` has the same 8 direct deps it had at the start of the v3.3.0-beta.2 release.
- **460+ tests passing under -race** across 44 platform packages.
- **Project-wide coverage 91%+** with all 60+ measured packages ≥80% (CI floor).
- **24 design patterns** documented in the 7 review files, applied consistently across all 9 features.
- **The platform and website are now in sync with the remote.** The CVE-for-AI portal is live at [/cve/](/cve/); the security.txt is live at [/.well-known/security.txt](/.well-known/security.txt).

#### What's still on the roadmap (not in v3.4.0+)

- **v3.4.0 GA** — gated on H1 (legal review) + H4 (security audit); expected Q3 2026
- **The v0.2 → v1.0 transition** (multi-tenant, scheduled digests, custom branding per customer) — deferred to v0.5/v1.0
- **The static CVE portal** — the Go package + the website portal are both shipped. The curated CVE entry browser (v0.3) and the auto-publish workflow are deferred
- **The Tier 6+ roadmap** (speculative): real-time SOC analyst AI copilot, PentestGPT, AI-specific SOAR, CNA with MITRE

### v3.3.0-beta.2 - 2026-06-08 - EU AI Act Beta (Integrity Hotfix) 🩹

_Released 2026-06-08. This is a code-content fix, not a security fix. v3.3.0-beta.1 was tagged on the same day, but a release-integrity review discovered that 5 commits implementing the EU AI Act work (Phases 1.1, 1.2, 1.3) and the gitignore enforcement work had never been merged to `main`. v3.3.0-beta.2 fixes this integrity gap. **No CVE, no vulnerability, no leaked data.** The missing work was always present on a feature branch; it was never in any public release._

**What changed vs. v3.3.0-beta.1:**
- ✅ **EU AI Act sub-package** (`pkg/compliance/eu-ai-act/`, 82 controls) — **NOW ACTUALLY INCLUDED** (was missing from beta.1)
- ✅ **EU AI Act customer 1-pager** (`docs/compliance/eu-ai-act.md`, 104 lines) — **NOW INCLUDED**
- ✅ **EU AI Act full control mapping** (`docs/compliance/eu-ai-act-mapping.md`, 438 lines) — **NOW INCLUDED**
- ✅ **Marketing content files** (`content/docs.md`, `content/tech.md`, `content/changelog.md`) — **NOW INCLUDED**
- ✅ **Website update** (`docs/website/index.html`, EU AI Act section) — **NOW INCLUDED**
- ✅ **Pre-commit guard rail** (`.githooks/pre-commit` blocks `plans/` + `legal-docs/` staging) — **NOW ACTIVE**
- ✅ **`.gitignore` policy header** (12-line "no force-add" directive) — **NOW IN EFFECT**
- ✅ **gofmt** — 4 files cleaned up (CI caught 4 files needing formatting in the merge)
- ✅ **Action versions** — all 8 actions in `.github/workflows/security.yml` bumped to latest (Node 20 → Node 24, fixes GitHub deprecation warnings)
- ✅ **gitleaks CI re-enabled** — free OSS license configured as `GITLEAKS_LICENSE` GitHub secret (was disabled in beta.1 due to paid license requirement)
- ✅ **15 P3/P4 golangci-lint issues fixed** (in commit `8b69aa2`, pre-beta.2)

**Tiers and modules** — unchanged from beta.1.

**For full release notes see [CHANGELOG.md in the GitHub repo](https://github.com/aegisgatesecurity/aegisgate-platform/blob/main/CHANGELOG.md) and the [v3.3.0-beta.2 release page](https://github.com/aegisgatesecurity/aegisgate-platform/releases/tag/v3.3.0-beta.2).**

### v3.3.0-beta.1 - 2026-06-08 - EU AI Act Beta (Superseded)

> **Note:** This release was superseded by [v3.3.0-beta.2](/changelog/#v330-beta2---2026-06-08---eu-ai-act-beta-integrity-hotfix-) on the same day (2026-06-08) due to a release-integrity gap: the EU AI Act sub-package and related work were advertised in the CHANGELOG but had not been merged to `main` at the time of the v3.3.0-beta.1 tag. The v3.3.0-beta.1 tag is preserved at SHA `64d0ab5` for historical record; do not use it. Use [v3.3.0-beta.2](https://github.com/aegisgatesecurity/aegisgate-platform/releases/tag/v3.3.0-beta.2) instead.


### v3.5.0 - 2026-07-28 - Compliance Engine v2, gRPC, Trust API, SIEM, SSO Persistence 🏛️

> **v3.5.0** is a major feature release: FedRAMP automation from 82→151 controls (88.8%), gRPC service layer with 50 RPCs, Trust API attestation, SIEM promotion, SSO PostgreSQL persistence, token analytics, and PDF export.

#### Highlights

- **FedRAMP 151/170 automated (88.8%)** — 69 controls promoted from manual/stub to real CheckFuncs. 19 remaining are genuinely customer-responsibility (policy-only, HR, physical security).
- **gRPC service layer** — 7 services, 50 RPCs, health checking, reflection, TLS.
- **Trust API attestation** — Cryptographic attestation with RFC 3161 TSA timestamping.
- **SIEM promotion** — Real event forwarding to Splunk/Datadog/ELK.
- **SSO PostgreSQL persistence** — Sessions survive restarts. ACR value mapping for OIDC.
- **Token analytics** — Per-request usage metrics wired into the pipeline.
- **PDF export** — Questionnaire results to formatted PDF with scoring and evidence.

#### Breaking Changes

- Community tier established as free forever. All features available in the open-source build.


_Released 2026-06-08. This is a BETA release, not a commercial launch. Advanced features are intentionally hidden pending counsel review and the v3.4.0 security audit._

**Highlights:**
- **EU AI Act Compliance Module (NEW)** — 82 controls across 8 categories of the EU AI Act, gated by the existing license + module framework. Available in the open-source build.
- **7-tool security self-attestation** — gosec, govulncheck, golangci-lint, gitleaks (837→0 findings via allowlist), trivy, syft, nmap. Self-attested as production-ready for beta; full pentest planned for v3.4.0+.
- **v3.3.1 hardening pass** — Dockerfile base images pinned to SHA256 digests, K8s seccompProfile.RuntimeDefault added, all 16 P1+P2 golangci-lint findings fixed.
- **Minimum-viable docs** — 6 v2.0 docs + 1 Beta User Agreement. Self-drafted, not legal advice; counsel review deferred to v3.4.0+.
- **Advanced feature visibility** — advanced deployment features and all 6 module options are hidden in the v3.3.0-beta.2 web UI with a "coming-soon" placeholder.

**Available tiers in this beta:**
- Community (free) — unchanged
- Starter — removed (consolidated into Community)
- Developer — removed (consolidated into Community)
- Professional — removed (consolidated into Enterprise)
- Enterprise (self-hosted) — all features included

**Module availability:**
- All 6 modules (HIPAA, PCI-DSS, SOC 2, ISO 42001, FedRAMP, FIPS 140-2/140-3) are hidden in this beta. EU AI Act is the only new module addition; the other 6 were already available in v3.2.0 but are now gated behind the same hidden placeholder.

**Verified:**
- `go build ./...` exit 0
- `go test ./...` 49 packages PASS, 0 FAIL
- gitleaks 0 findings (allowlist in `.gitleaks.toml`)
- golangci-lint 15 P3/P4 issues (deferred)
- Security CI: 8 jobs all green
- Release workflow: binary + container + SBOM attestation all successful

**For full release notes see [CHANGELOG.md in the GitHub repo](https://github.com/aegisgatesecurity/aegisgate-platform/blob/main/CHANGELOG.md) and the [v3.3.0-beta.1 release page](https://github.com/aegisgatesecurity/aegisgate-platform/releases/tag/v3.3.0-beta.1) (superseded — see v3.3.0-beta.2 above).**

### v3.2.0 - In Progress (Phases 1–5 complete; release prep next)

_Released 2026-06-05 (Phase 1, module extraction) — final release after Phase 6._

#### Trust Framework — 5th Pillar (Phase 4) — _Completed 2026-06-05_

The newest architectural pillar: continuous, per-agent cryptographic trust scoring with Ed25519-signed attestations. The Trust Framework ties the four protocol pillars (HTTP API, MCP, A2A, RESPONSE) into a single, auditable trust story.

- **Per-session trust score** — `GET /api/v1/trust/score?session=ID` returns a 0–100 score with a component breakdown (threat blocks, tool risk average, A2A capabilities used, response findings).
- **Signed attestations** — every event emits an Ed25519-signed attestation. Verify offline with the public key.
- **Attestations feed** — `GET /api/v1/trust/attestations?since=TIMESTAMP&limit=100` returns the rolling event log.
- **enterprise gate** — the `TRUST_PILLAR_ENABLED` feature flag activates the API for Professional and enterprise deploymentss. Lower tiers receive HTTP 402.
- **Powers the Compliance Scan Engine** — the trust layer is the substrate that the `/api/v1/compliance/scan` and `/api/v1/compliance/report` endpoints query.

#### Compliance Modules (Phase 1, Module Extraction) — _Completed 2026-06-05_

Six compliance modules are now available as add-ons to any deployment.

| Module | Required Tier | Description |
|---|---|---|
| HIPAA | Enterprise | HIPAA-compliant logging, PHI detection, BAA support |
| PCI-DSS | Enterprise | Payment card data detection, PCI-scoped audit logs |
| SOC 2 | Enterprise | SOC 2 control mapping and evidence collection |
| ISO 42001 | Enterprise | ISO/IEC 42001 AI management system controls |
| FedRAMP | Enterprise | FedRAMP Moderate/High control mapping, continuous monitoring |
| FIPS 140-2/140-3 | Enterprise | FIPS-validated cryptography enforcement, HSM integration |

All 6 modules are live in the admin dashboard.

#### Tier Consolidation (Phase 2) — _Completed 2026-06-05_

Enterprise deployments consolidated. All features available under Apache 2.0 (community) or self-hosted deployment.

The Pro tier also picked up the **Trust Framework** and the **Compliance Scan API** as enterprise features in v3.2.0 — see the [docs](/docs/) for details.

#### Compliance Scan Engine (Phase 3) — _Completed 2026-06-05_

Two new public endpoints, available on Developer+ tiers (with a valid license key):

- `GET /api/v1/compliance/scan` — returns a snapshot of every enforced framework: total controls, enforced controls, compliance percentage, and any missing modules that would close gaps. Response shape:

  ```json
  { "frameworks": [
      { "name": "hipaa", "controls_total": 54, "controls_enforced": 48, "compliance_pct": 88.9, "missing_modules": [] },
      { "name": "pci",   "controls_total": 64, "controls_enforced": 64, "compliance_pct": 100.0, "missing_modules": [] }
  ] }
  ```

- `GET /api/v1/compliance/report?framework=hipaa` — returns the full control list for a single framework, with `enforced`, `description`, and the source `module`. Suitable for auditor export.

The scan engine is backed by the trust layer's attestation feed (Phase 4), so control coverage reflects the actual enforced behavior, not a static catalog.

#### Website Refresh for the 5-Pillar Story (Phase 5) — _Completed 2026-06-05_

The marketing site has been updated to reflect the v3.2.0 5-pillar architecture:

- [Homepage](/) — the hero card grid now lists the four protocol pillars plus a highlighted **Trust Framework** card (new in v3.2.0).
- [Tech page](/tech/) — the "Five Pillars" section is reordered (HTTP API, MCP, A2A, RESPONSE, Trust) and the Trust Framework gets its own detail table (8 components, 2 API endpoints, attestation format, tier gating).
- [Enterprise page](/docs/) — 27 compliance frameworks available in the open-source build.
- [Enterprise page](/docs/) — Trust Framework and Compliance Scan API details.

#### Upcoming in v3.2.0
- **Release engineering** — `VERSION` bump, GPG-signed annotated tag `v3.2.0`, GitHub Release with notes, SBOM re-generation, cosign signing, container image push to GHCR. (Phase 6.)

---

### v3.1.1 - Tier Rate Limit Drift Fix

_Released 2026-06-05_

This release fixes a critical drift between the website-promised tier limits and the code-enforced tier limits. Deployments using Starter, Developer, or Professional tiers were silently receiving 40–70% underdelivery on rate limits and concurrent users/agents.

#### Tier Rate Limit Corrections
- **Starter configuration** — removed (consolidated into Community tier)
- **self-hosted deployments** — proxy 600 → 1000 RPM, MCP 300 → 500 RPM, users 10 → 25, agents 5 → 25
- **enterprise deployments** — proxy 3000 → 10000 RPM, MCP 1500 → 5000 RPM, users 50 → 100, agents 25 → 100
- **enterprise deployments** — unchanged (-1/-1, unlimited)

#### Webhook Hardening
- Tier validation in the license activation webhook: unknown values are now rejected with a structured `invalid_tier` error instead of silently generating a license for an arbitrary string
- Tier alias normalization (e.g., `"pro"` → `"professional"`, `"free"` → `"community"`) for consistent downstream behavior

#### Tooling
- Go 1.26.3 → 1.26.4 (security fix for `crypto/x509` and `net/textproto` stdlib vulnerabilities)
- Binary `aegisgate-platform` is no longer tracked in git; use `go build` to compile from source (see README "Build from Source")

#### v2.x Status
**v2.x is end-of-life as of 2026-12-31.** No security updates will be issued after that date. v3.x is the only actively supported line. See the [v2.x EOL notice](#) for migration guidance.

---

### v3.1.0 - Current

_Released 2026-05-27_

#### New Security Packages
- **atlas** — MITRE ATLAS adversarial AI threat detection (66 techniques, 100% coverage)
- **computeruse** — Claude Computer Use security guard (URL denylist, screenshots, keystrokes)
- **correlation** — Cross-protocol threat correlation engine (94.4% coverage)
- **trust/identity** — Agent cryptographic identity (ECDSA P-256, 90.9% coverage)

#### Threat Modeling
- Comprehensive STRIDE analysis for all packages
- CVSS scoring for 25+ threats (7 Critical, 11 High, 7 Medium)
- MITRE ATLAS full coverage (ATLAS-MCP, ATLAS-A2A, ATLAS-LLM)
- Full documentation at /plans/THREAT-MODEL-STRIDE.md

#### Security Improvements
- **Fail-Secure Bridge Design** — Insecure fallback replaced with fail-closed behavior
- **Prompt Injection Detection** — 8 new patterns added (45+ total)
- **OWASP LLM Top 10** — Full implementation complete
- **MITRE ATLAS** — 66 adversarial AI techniques (up from 52)

#### CI/CD Improvements
- DCO bot detection: EMAIL field check for [bot] patterns
- Build error fix: webhook server return statements
- GOFLAGS=-mod=mod: security workflow dependency listing

#### Key Metrics
- Test Coverage: **97.8%** (up from 97.7%)
- Total Tests: **5,484** (up from 2,548)
- Security Coverage: **92.4%**
- Compliance Coverage: **98.7%**

---

### v3.0.0

_Released 2026-05-20_

- ACP Protocol security layer with HMAC verification
- Agent Response Security (RESPONSE package) — PII/secret scanning
- Five-pillar architecture: HTTP API, MCP, A2A, ACP, RESPONSE (the Trust Framework was added as the cross-cutting 5th pillar in v3.2.0)
- 97.7% test coverage, 2,548 tests
- OWASP LLM Top 10 patterns (49 patterns)

---

### v2.0.1

_Released 2026-05-06_

- FAIL-CLOSED AUDIT: 9 critical + 5 high vulnerabilities fixed
- A2A capability persistence — capabilities survive pod restarts
- Comprehensive health checks — /health verifies all subsystems
- SLA/SLO definitions — new /api/v1/sla endpoint
- gosec alerts resolved — directory/file permissions, error handling

---

### v2.0.0

_Released 2026-05-05_

#### A2A Agent Security (Major Release)
- mTLS authentication — X.509 certificate validation for agent identity
- HMAC-SHA256 integrity — Full request body signature verification
- Capability enforcement — Least-privilege per agent from YAML config
- Token-bucket rate limiting — Per-agent request quotas (default 100 req/min)
- License-aware A2A enforcement — ECDSA P-256 cryptographic validation

#### Observability
- A2A Prometheus metrics (a2a_license_failures_total, a2a_capability_denials_total, etc.)
- A2A startup status logging in server logs

---

_For older releases, see [GitHub Releases](https://github.com/aegisgatesecurity/aegisgate-platform/releases)._
