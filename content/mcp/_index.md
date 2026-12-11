---
title: "AegisGate MCP — Secure MCP Server Framework"
description: "Free, open-source MCP server framework with 23 security layers. Zero external dependencies. Apache 2.0. Protect AI agents from prompt injection, tool poisoning, and malicious tool calls."
type: "landing"
---

<div class="ml-notice">
<strong>⚠ Notice — 2026-11-23: ML detection withdrawn.</strong> All detection-rate, catch-rate, and false-positive figures on this page that derive from the neural threat model are void. The model was withdrawn after its training corpus failed an independent label audit. Deterministic (non-ML) detection is unaffected. See <a href="/changelog/">changelog</a>.
</div>


<!-- ============================================================
     MCP STANDALONE SERVER FRAMEWORK
     ============================================================ -->

> **🛡️ AegisGate MCP v1.10.0 is LIVE** — 23 security layers plus the iocguard (350 vendored protocol-class IOC rows from the 2,224-indicator founder-adjudicated bundle — MCP guards itself against hexstrike/loop/strix protocol fingerprints, monitor-severity telemetry with the enforce flag default off), Streamable HTTP transport with SSE streaming, server-initiated notifications, resource subscriptions, resource templates, tool poisoning detection, pure-Go (CGO-free) build, zero dependencies. [View on GitHub](https://github.com/aegisgatesecurity/aegisgate-mcp) (free, open source, Apache 2.0).

<div class="alert alert-success alert-center">
<strong>🛡️ AegisGate MCP</strong> is a <strong>free, open-source MCP server framework</strong> built for security-first AI agent deployments.
23 layers of defense, zero external dependencies, signed releases.
<br><br>
<a href="https://github.com/aegisgatesecurity/aegisgate-mcp" target="_blank" rel="noopener noreferrer" class="btn btn-primary">View on GitHub →</a>
<a href="https://github.com/aegisgatesecurity/aegisgate-mcp/releases/tag/v1.10.0" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Download v1.10.0 →</a>
</div>

---

## What Is AegisGate MCP?

AegisGate MCP is a standalone MCP server framework that applies **23 security layers** to every JSON-RPC request — from prompt injection detection to tool poisoning prevention to response scanning. It's the security-hardened alternative to the official MCP SDKs, designed for teams that can't afford to treat MCP security as an afterthought.

- **Protocol:** MCP 2025-06-18
- **Language:** Go 1.27.5
- **License:** Apache 2.0
> **Patent Pending** (8 U.S. provisional applications). Published research on [SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652138).
- **Dependencies:** Zero (no `require` directives in go.mod)

## 23 Security Layers

| # | Layer | What It Does |
|---|-------|-------------|
| 1 | Regex Pattern Matching | 132 patterns detect known injection vectors |
| 2 | ATLAS Compliance | Maps to ATLAS threat framework |
| 3 | ~~Neural ML Detection~~ | **Withdrawn 2026-11-23** — corpus label audit failure; deterministic layers remain |
| 4 | Tool Poisoning Detection | Scans tool descriptions and schemas at registration |
| 5 | RBAC | Role-based access control per tool |
| 6 | Policy Engine | Configurable allow/deny rules |
| 7 | Audit Logging | Full session recording, ATLAS-mapped |
| 8 | Response Scanning | Scans tool outputs before returning to client |
| 9 | Rate Limiting | Per-session, per-tool, per-client |
| 10 | Session Management | 256-bit session IDs, 30-min expiry |
| 11-23 | Additional layers | Signature verification, guardrails, chain analysis, evasion detection (L2.5), elicitation support, and more |

## Transports

| Mode | Flag | Description |
|------|------|-------------|
| TCP | `--transport tcp` (default) | TCP listener, supports TLS/mTLS |
| stdio | `--transport stdio` | Standard MCP stdin/stdout for local clients |
| HTTP | `--transport http` | Streamable HTTP (MCP 2025-06-18) with `Mcp-Session-Id` session management and SSE streaming |

## What's New in v1.10.0 — MCP Guards Itself (the iocguard)

- **`internal/iocguard` — vendored protocol-class IOC guard** — the MCP/HTTP-protocol-class rows of the platform's **2,224-indicator founder-adjudicated bundle** (2026-12-11) vendored as a checksum-guarded copy: **350 rows** — hexstrike 329 (150 `@mcp.tool` names, 156 `@app.route` paths, agent-class/port/env/header rows), loop 18 (15 graphd protocol keys + `X-Loop-Tool-Token` + lease URIs), strix 3 (`X-Strix-Workspace`/`X-Strix-Authorization` + billing route). Exact-match, expiry-aware (time-boxed rows go quiet after `expiresAt`)
- **Monitor-first telemetry** — `handleCallTool` checks tool name + params; matches surface as monitor-severity `slog.Warn` + `ioc_detected` audit entries. The `-ioc-enforce` flag (`AEGISGATE_IOC_ENFORCE`, default **OFF**) denies only blocking-tier rows — medium rows are alert-only per the founder's 2026-12-11 adjudication
- **Checksum-guarded vendoring** — `SYNC_CHECKSUMS.txt` + a drift-failing sync guard (`scripts/iocguard-sync.sh`) keep the vendored subset byte-identical to the platform bundle; FP-proven against a benign standard MCP/JSON-RPC corpus
- **Batch JSON-RPC session-header fix** — batch requests containing an `initialize` item now surface the created session to the client (previously single-request paths only)
- **Go 1.27.4 → 1.27.5 CVE chain** — GO-2026-7051 (net/http) + GO-2026-7052 (http2); coverage floor now 9/9 packages ≥ 90%

Previously (v1.9.0, 2026-12-10): PQC TLS 1.3 by default (hybrid X25519MLKEM768), ML-DSA-65 request auth (dual-verify/dual-sign, 2027-06-30 classical cutoff), ML excision (pure-Go build), and the 90% per-package coverage floor.

## Quick Start

```bash
# Download signed binary
wget https://github.com/aegisgatesecurity/aegisgate-mcp/releases/download/v1.10.0/mcp-server-linux-amd64
chmod +x mcp-server-linux-amd64

# Run with demo tools
./mcp-server-linux-amd64 --demo --addr :8081

# Or use Docker
docker run -p 8081:8081 ghcr.io/aegisgatesecurity/aegisgate-mcp:1.10.0
```

## Use as a Go Library

```go
import "github.com/aegisgatesecurity/aegisgate-mcp"

srv, _ := mcpsecurity.NewSecuredMCPServer(cfg)
srv.RegisterTool("my-tool", "Description", 10, inputSchema, handler)
srv.RegisterResource("file:///data", "Data", "Data resource", "application/json", resourceHandler)
srv.RegisterPrompt("greeting", "Greeting prompt", promptHandler)
srv.Start(ctx)
```

## Supply Chain Integrity

Every release includes Cosign-signed assets (ML binary variants withdrawn 2026-11-23):
- Binaries for amd64 and arm64 (ML variants withdrawn 2026-11-23; see the releases page for current assets)
- 4 SHA256 checksums
- 4 Cosign bundles (Sigstore/Fulcio/Rekor)
- SBOM attestation on container images

## Comparison

| Feature | AegisGate MCP | Official MCP SDK | mcpgate | mcp-shield |
|---------|--------------|-----------------|---------|------------|
| Security layers | 23 | 0 | ~5 | ~3 |
| Tool poisoning detection | ✅ | ❌ | ❌ | ❌ |
| ML threat detection | Withdrawn 2026-11-23 | ❌ | ❌ | ❌ |
| SSE streaming | ✅ | ❌ | ❌ | ❌ |
| External dependencies | 0 | Many | Many | Many |
| Supply chain signing | ✅ Cosign | ❌ | ❌ | ❌ |
| Protocol version | 2025-06-18 | 2025-06-18 | 2024-11-05 | 2024-11-05 |

See [full comparison](https://github.com/aegisgatesecurity/aegisgate-mcp/blob/main/docs/comparison.md) and [OWASP MCP Top 10 mapping](https://github.com/aegisgatesecurity/aegisgate-mcp/blob/main/docs/owasp-mcp-top-10.md).

## When to Upgrade to Platform

AegisGate MCP is free and standalone. When you need broader coverage (OAuth/SAML/SSO, SIEM integration, 31 compliance frameworks, multi-protocol support), see [AegisGate Platform](/platform).

| Need | AegisGate MCP (free) | AegisGate Platform |
|------|---------------------|-------------------|
| Secure MCP server | ✅ 23 layers | ✅ Embedded |
| ML threat detection | Withdrawn 2026-11-23 | Withdrawn 2026-11-23 |
| OAuth/SAML/SSO | ❌ Bearer tokens | ✅ Full SSO |
| SIEM integration | ❌ File + Prometheus | ✅ 11 platforms |
| Compliance | ❌ | ✅ 31 frameworks |
| Scale | 250 connections | Unlimited |