---
title: "AegisGate — Open-Source AI Security Research Project"
description: "Open-source AI security research project. Browser protection, developer-grade local proxy, standalone MCP server security framework, AI artifact static analysis scanner, and self-hosted AI security gateway. Five tools that protect you before you press send on any AI tool — from ChatGPT to Copilot to custom LLMs to MCP agents to training data."
type: "landing"
mermaid: true
---


<div class="ml-notice">
<strong>⚠ Notice — 2026-11-23: ML detection withdrawn.</strong> All detection-rate, catch-rate, and false-positive figures on this page that derive from the neural threat model are void. The model was withdrawn after its training corpus failed an independent label audit. Deterministic (non-ML) detection is unaffected. See <a href="/changelog/">changelog</a>.
</div>

<!-- ============================================================
     HERO SECTION — Brand + Suite Overview
     Target: ALL users. Plain language. What is AegisGate?
     ============================================================ -->

<div class="hero-badges-wrapper">
<div class="project-badges">
    <a href="https://github.com/aegisgatesecurity/aegisgate-platform/releases/tag/v6.2.6" target="_blank" rel="noopener noreferrer"><img src="/img/badges/platform-version.svg?v=6.2.6" alt="Platform Version" width="119" height="20" loading="lazy"></a>
    <a href="https://github.com/aegisgatesecurity/aegisgate-mcp/releases/tag/v1.11.1" target="_blank" rel="noopener noreferrer"><img src="/img/badges/mcp-version.svg?v=1.11.1" alt="MCP Version" width="104" height="20" loading="lazy"></a>
    <a href="https://github.com/aegisgatesecurity/aegisgate-lens/releases/tag/v0.10.0" target="_blank" rel="noopener noreferrer"><img src="/img/badges/lens-version.svg?v=0.10.0" alt="Lens Version" width="119" height="20" loading="lazy"></a>
    <a href="https://github.com/aegisgatesecurity/aegisgate-rampart/releases/tag/v0.13.0" target="_blank" rel="noopener noreferrer"><img src="/img/badges/rampart-version.svg?v=0.13.0" alt="Rampart Version" width="119" height="20" loading="lazy"></a>
    <a href="https://github.com/aegisgatesecurity/aegisgate-scanner/releases/tag/v0.15.10" target="_blank" rel="noopener noreferrer"><img src="/img/badges/scanner-version.svg?v=0.15.10" alt="Scanner Version" width="119" height="20" loading="lazy"></a>
    <a href="https://github.com/aegisgatesecurity/aegisgate-platform" target="_blank" rel="noopener noreferrer"><img src="/img/badges/license.svg" alt="License" width="108" height="20" loading="lazy"></a>
</div>
</div>

<p class="hero-description">Every time you type a prompt into an AI tool, you might be leaking sensitive data — passwords, API keys, personal information, trade secrets. <strong>AegisGate catches those risks before you press send.</strong> Five tools, one mission: secure every AI interaction.</p>

<div class="alert alert-success alert-center">
<strong>Apache 2.0 Licensed.</strong> 100% open-source. No data collection. No vendor lock-in. Self-hosted only. Deploy in 60 seconds.
</div>

<div class="alert alert-info alert-center" style="font-size:0.9rem;">
<strong>Patent Pending.</strong> AegisGate technologies are patent pending (8 provisional applications) — including cryptographic identity, capability contracts, trust scoring, multi-layered detection, compliance mapping, AI response scanning, AI artifact static analysis, and federated detection gap analysis, and unified AI agent lifecycle management with automated credential revocation.
</div>

<div class="alert alert-success alert-center" style="font-size:0.9rem;">
<strong>📚 Published Research.</strong> Our whitepaper, <em>"AegisGate: A Multi-Layered Security Architecture for AI Agent Communication"</em>, was published on SSRN in 2026 and covers the then-current three-layer detection pipeline (303 regex patterns plus the since-withdrawn CharCNN-BiLSTM neural model) and federated IOC architecture. ML detection was withdrawn 2026-11-23; see <a href="/changelog/">changelog</a>. <a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652138" target="_blank" rel="noopener noreferrer">Read the paper →</a>
</div>

<!-- ============================================================
     AEGISGATE SUITE ARCHITECTURE
     Visual overview of how all five products work together
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">Complete AI Security Suite</h2>

<p style="text-align:center; color:#888; font-size:1.1rem; margin-bottom:40px;">From individual users to research teams — comprehensive protection at every layer.</p>

{{< mermaid >}}
flowchart LR
    subgraph Individual["🛡️ Individual Users"]
        A[Browser Extension]
        A1[Lens]
        A2[14 AI Chat Tools]
        A3[Zero Data Collection]
    end

    subgraph Developer["⚡ Developers"]
        B[Local Proxy + IDE]
        B1[Rampart]
        B2[Copilot/Cursor/LLMs]
        B3[Real-time Detection]
    end

    subgraph MCPServer["🔌 MCP Server Devs"]
        E[MCP Framework]
        E1[AegisGate MCP]
        E2[23 Security Layers]
        E3[Zero Dependencies]
    end

    subgraph MLOps["🔬 ML/Ops Teams"]
        F[Static Analysis Scanner]
        F1[AegisGate Scanner]
        F2[630 Patterns]
        F3[SARIF / SBOM / CI]
    end

    subgraph Enterprise["🏢 Enterprise"]
        C[Security Gateway]
        C1[Platform]
        C2[6 Attack Surfaces]
        C3[31 Frameworks]
    end

    subgraph Core["🔐 Core Detection Engine"]
        D[322+ Patterns]
        D1[PII + Secrets]
        D2[XSS + Compliance]
        D3[Adversarial Patterns]
    end

    Individual --> Core
    Developer --> Core
    MCPServer --> Core
    MLOps --> Core
    Enterprise --> Core

    style Individual fill:#1a1f2e,stroke:#38bdf8,stroke-width:2px
    style Developer fill:#1a1f2e,stroke:#f59e0b,stroke-width:2px
    style MCPServer fill:#1a1f2e,stroke:#06b6d4,stroke-width:2px
    style MLOps fill:#1a1f2e,stroke:#ec4899,stroke-width:2px
    style Enterprise fill:#1a1f2e,stroke:#10b981,stroke-width:2px
    style Core fill:#1a1f2e,stroke:#8b5cf6,stroke-width:2px
{{< /mermaid >}}

<!-- ============================================================
     FIVE PRODUCTS — Audience Paths (MOVED TO TOP)
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">Five Products, One Mission</h2>

<p style="text-align:center; color:#888; font-size:1.1rem; margin-bottom:40px;">Pick your path — we'll meet you where you are. All Apache 2.0, all free, all open source.</p>

<div class="card-grid-2x2">

<!-- ── BEGINNER PATH: LENS ────────────────────────────────── -->
<div class="card" style="border-color:#38bdf8;">
<h3>🛡️ Lens — For Everyone <span class="badge">FREE</span></h3>
<p><strong>You use ChatGPT, Claude, or other AI chat tools.</strong></p>
<p>Lens is a free browser extension that watches what you type into AI chat sites. If you're about to send your Social Security number, a password, an API key, or a prompt injection attack — it warns you <em>before</em> you click send.</p>
<ul>
<li>Works with 14 AI chat tools (ChatGPT, Claude, Gemini, Copilot, NotebookLM, Qwen, Kimi, Doubao, and more)</li>
<li>Detects PII, passwords, API keys, XSS, compliance risks, and adversarial attacks</li>
<li>100% on-device — nothing ever leaves your browser</li>
<li>Free forever. No account needed. No data collected.</li>
</ul>
<p class="card-actions">
<a href="https://chromewebstore.google.com/detail/aegisgate-lens/lkioinepjpjfdhiggaomoafnhagfcjip" class="btn btn-primary">Install for Chrome →</a>
<a href="https://addons.mozilla.org/en-US/firefox/addon/aegisgate-lens/" class="btn btn-primary">Install for Firefox →</a>
<a href="/lens/" class="btn btn-secondary">Learn more →</a>
</p>
</div>

<!-- ── ADVANCED PATH: RAMPART ─────────────────────────────── -->
<div class="card" style="border-color:#f59e0b;">
<h3>⚡ Rampart — For Developers <span class="badge">FREE</span></h3>
<p><strong>You write code and use AI coding tools like Copilot or Cursor.</strong></p>
<p>Rampart runs as a local proxy on your machine, intercepting AI traffic from any tool — Copilot, Cursor, local LLMs, API calls. It scans prompts and responses for security risks in real-time, right in your IDE.</p>
<ul>
<li>Local proxy mode: intercepts all AI traffic transparently</li>
<li>IDE integration: VS Code, Cursor, JetBrains, Neovim, any LSP editor</li>
<li>Real-time detection in your editor — no context switching</li>
<li>Catches secrets, PII, injection attacks before they reach the AI model</li>
<li>Free and open source (Apache 2.0). No account needed. No data collected.</li>
</ul>
<p class="card-actions">
<a href="https://github.com/aegisgatesecurity/aegisgate-rampart/releases/tag/v0.13.0" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Download Rampart →</a>
<a href="/rampart/" class="btn btn-secondary">Learn more →</a>
</p>
</div>

<!-- ── MCP SERVER DEVS: AEGISGATE MCP ─────────────────────── -->
<div class="card" style="border-color:#06b6d4;">
<h3>🔌 MCP — For MCP Server Developers <span class="badge">FREE</span></h3>
<p><strong>You build or run MCP servers and need to secure them.</strong></p>
<p>AegisGate MCP is a standalone MCP server framework that applies 23 security layers to every JSON-RPC request — prompt injection detection, tool poisoning prevention, evasion detection, and response scanning. Zero external dependencies. Works with any MCP client.</p>
<ul>
<li>23 security layers: regex, ATLAS compliance, evasion, tool poisoning, RBAC, rate limiting, audit logging</li>
<li>NEW v1.10.0 — the iocguard: MCP guards its own protocol traffic against 350 vendored adversary fingerprints (hexstrike/loop/strix) from the 2,224-indicator founder-adjudicated bundle — monitor-severity telemetry, enforce off by default</li>
<li>Streamable HTTP, TCP, and stdio transports with SSE streaming and elicitation support</li>
<li>Zero dependencies — air-gapped deployment, no supply chain CVEs, single Go binary</li>
<li>Published to MCP Registry: <code>io.github.aegisgatesecurity/aegisgate-mcp</code></li>
<li>Free and open source (Apache 2.0). No telemetry. No data egress.</li>
</ul>
<p class="card-actions">
<a href="https://github.com/aegisgatesecurity/aegisgate-mcp/releases/tag/v1.10.0" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Download MCP v1.10.0 →</a>
<a href="/mcp/" class="btn btn-secondary">Learn more →</a>
</p>
</div>

<!-- ── ML/OPS: AEGISGATE SCANNER ──────────────────────────── -->
<div class="card" style="border-color:#ec4899;">
<h3>🔬 Scanner — For ML/Ops Teams <span class="badge">FREE</span></h3>
<p><strong>You build AI pipelines and need to secure training data, RAG docs, and model artifacts.</strong></p>
<p>AegisGate Scanner is a static analysis tool that scans AI artifacts — training datasets, RAG documents, model configs, agent skills — for prompt injection, secrets, PII, dangerous code, and compliance violations. 630 regex patterns. SARIF output for CI/CD. GitHub Action. Dual Docker images.</p>
<ul>
<li>9 security categories: secrets, PII, prompt injection, compliance, dangerous code, web, OT/ICS, AI/ML, metadata</li>
<li>630 regex patterns with deterministic detection</li>
<li>8 output formats including SARIF for GitHub Code Scanning, SBOM generation</li>
<li>Zero runtime dependencies — air-gapped capable, no supply chain CVEs</li>
<li>GitHub Action for one-step CI integration. Docker images.</li>
<li>Patent pending — US Provisional App. No. 64/174,824</li>
</ul>
<p class="card-actions">
<a href="https://github.com/aegisgatesecurity/aegisgate-scanner/releases/tag/v0.9.2" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Download Scanner v0.7.1 →</a>
<a href="/scanner/" class="btn btn-secondary">Learn more →</a>
</p>
</div>

<!-- ── ENTERPRISE PATH: PLATFORM ─────────────────────────── -->
<div class="card" style="border-color:#10b981;">
<h3>🏢 Platform — For Teams & Organizations</h3>
<p><strong>You need to secure AI usage across your entire organization.</strong></p>
<p>Platform is a self-hosted AI security gateway that sits between your users and any AI service. It scans all AI traffic — HTTP APIs, MCP, agent-to-agent protocols, and AI responses — with 31 compliance frameworks, SIEM/SOAR integration, and a web UI.</p>
<ul>
<li>6 attack surfaces: HTTP API, MCP, A2A, ACP, Response, Trust Framework</li>
<li>Ships the 2,224-indicator founder-adjudicated IOC bundle as first-class platform data (2026-12-11)</li>
<li>31 compliance frameworks (HIPAA, SOC 2, EU AI Act, FedRAMP, and more)</li>
<li>SIEM integration (11 platforms), SOAR integration (4 platforms)</li>
<li>Web UI, multi-tenant, air-gapped deployment, single 19.1MB Go binary</li>
</ul>
<p class="card-actions">
<a href="https://demo.aegisgatesecurity.io/" target="_blank" rel="noopener noreferrer" class="btn btn-primary">🚀 Try the Live Demo</a>
<a href="/platform/" class="btn btn-secondary">Learn more →</a>
</p>
</div>

</div>

<!-- ============================================================
     WHAT DOES AEGISGATE ACTUALLY DETECT?
     Plain language for all users
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">What does AegisGate catch?</h2>

<p style="text-align:center; color:#888; font-size:1.1rem; margin-bottom:40px;">The risks you didn't know you were taking.</p>

<div class="card-grid card-grid-2x2">

<div class="card">
<h3>🔐 Personal Information (PII)</h3>
<p>Social Security numbers, email addresses, phone numbers, passport numbers, credit card numbers, bank routing numbers. If it identifies a person, Lens and Rampart catch it before it reaches the AI.</p>
</div>

<div class="card">
<h3>🔑 Secrets & Credentials</h3>
<p>API keys, AWS access keys, GitHub tokens, database passwords, private SSH keys, JWT tokens. The #1 way data breaches happen is secrets accidentally pasted into AI chat.</p>
</div>

<div class="card">
<h3>💉 Prompt Injection Attacks</h3>
<p>Adversarial prompts designed to manipulate AI into ignoring safety rules, leaking system prompts, or executing unauthorized actions. Deterministic detection (regex + MITRE ATLAS mapping) catches known attack patterns. Neural ML detection was withdrawn 2026-11-23; see <a href="/changelog/">changelog</a>.</p>
</div>

<div class="card">
<h3>📋 Compliance Risks</h3>
<p>Text that violates HIPAA, GDPR, PCI-DSS, EU AI Act, or 27 other regulatory frameworks. Teams get automatic compliance scanning on every AI interaction.</p>
</div>

</div>

<!-- ============================================================
     VERIFIABLE SECURITY — Enterprise Differentiators
     Positioned below the fold for enterprise visitors
     ============================================================ -->

<h2 style="text-align:center; margin-top:80px;">Enterprise Differentiators: Verifiable AI Security</h2>

<p style="text-align:center; color:#888; font-size:1.1rem; margin-bottom:40px;">For organizations that need cryptographic proof, not just compliance checklists.</p>

<div class="card-grid card-grid-2x2">

<!-- ── TRUST FRAMEWORK ─────────────────────────────────────── -->
<div class="card" style="border-color:#10b981;">
<h3>🔐 Trust Framework</h3>
<p><strong>Per-agent cryptographic identity with ECDSA P-256.</strong></p>
<p>Every agent gets a unique keypair. Every action is signed. Every attestation is independently verifiable — no server round-trip needed.</p>
<ul>
<li>Capability contracts enforced at runtime (fail-closed)</li>
<li>Real-time trust scoring (0-100) with anomaly detection</li>
<li>Signed attestations verifiable with OpenSSL</li>
<li>FIPS 140-2 crypto, air-gap compatible</li>
</ul>
<p><a href="/trust-framework/" class="btn btn-primary">Learn more →</a></p>
</div>

<!-- ── FEDERATED IOC STORE ────────────────────────────────── -->
<div class="card" style="border-color:#10b981;">
<h3>🛡️ Federated IOC Store</h3>
<p><strong>Crowdsourced AI threat intelligence via signed bundles.</strong></p>
<p>When one customer detects a novel attack, every customer is protected within minutes. Network effects make the platform stronger with every detection.</p>
<ul>
<li>AI-specific IOCs (prompt patterns, adversarial examples)</li>
<li>Real-time distribution (&lt; 5 minutes)</li>
<li>Cryptographically signed bundles (ECDSA P-256)</li>
<li>TAXII 2.1 + STIX 2.1 compatible</li>
</ul>
<p><a href="/federated-ioc/" class="btn btn-primary">Learn more →</a></p>
</div>

<!-- ── AIBOM GENERATOR ────────────────────────────────────── -->
<div class="card" style="border-color:#10b981;">
<h3>📋 AIBOM Generator</h3>
<p><strong>AI Bill of Materials for EU AI Act compliance.</strong></p>
<p>Automatically generate CycloneDX 1.6+ SBOMs extended with AI components. Track models, prompts, training data, and embeddings with cryptographic integrity.</p>
<ul>
<li>CycloneDX 1.6+ compliant (emerging standard)</li>
<li>Tracks models, prompts, datasets, embeddings</li>
<li>Byte-stable, cryptographically signed</li>
<li>PDF export for regulators, JSON for tooling</li>
</ul>
<p><a href="/aibom/" class="btn btn-primary">Learn more →</a></p>
</div>

<!-- ── CISO POSTURE DIGEST ────────────────────────────────── -->
<div class="card" style="border-color:#10b981;">
<h3>📊 CISO Posture Digest</h3>
<p><strong>Executive-ready PDF reports with multi-framework mapping.</strong></p>
<p>Automated, signed reports for CISOs, boards, and auditors. HIPAA, PCI-DSS, SOX, EU AI Act compliance in plain language — no dashboard login required.</p>
<ul>
<li>Executive summary with posture score (0-100)</li>
<li>Multi-framework compliance mapping</li>
<li>Trend analysis (6-month rolling)</li>
<li>Cryptographically signed, verifiable offline</li>
</ul>
<p><a href="/ciso-digest/" class="btn btn-primary">Learn more →</a></p>
</div>

</div>

<!-- ============================================================
     PRODUCT COMPARISON AT A GLANCE
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">Five products, one mission</h2>

<table class="comparison-table">
<thead>
<tr>
<th></th>
<th>🛡️ Lens</th>
<th>⚡ Rampart</th>
<th>🔌 MCP</th>
<th>🔬 Scanner</th>
<th>🏢 Platform</th>
</tr>
</thead>
<tbody>
<tr>
<td class="metric-label"><strong>Who it's for</strong></td>
<td>Everyone</td>
<td>Developers</td>
<td>MCP server devs</td>
<td>ML/Ops teams</td>
<td>Teams & Enterprises</td>
</tr>
<tr>
<td class="metric-label"><strong>What it protects</strong></td>
<td>Browser AI chat</td>
<td>IDE + local proxy</td>
<td>MCP JSON-RPC requests</td>
<td>AI artifacts & training data</td>
<td>All AI traffic</td>
</tr>
<tr>
<td class="metric-label"><strong>Deployment</strong></td>
<td>Browser extension</td>
<td>Local proxy + IDE plugin</td>
<td>Standalone binary / Docker</td>
<td>CLI / GitHub Action / Docker</td>
<td>Self-hosted server</td>
</tr>
<tr>
<td class="metric-label"><strong>AI tools covered</strong></td>
<td>10 chat tools</td>
<td>Copilot, Cursor, any LLM</td>
<td>Any MCP client</td>
<td>RAG docs, training data, models</td>
<td>Any HTTP/MCP/A2A traffic</td>
</tr>
<tr>
<td class="metric-label"><strong>Cost</strong></td>
<td>Free, open source (Apache 2.0)</td>
<td>Free, open source (Apache 2.0)</td>
<td>Free, open source (Apache 2.0)</td>
<td>Free, open source (Apache 2.0)</td>
<td>Free, open source (Apache 2.0)</td>
</tr>
<tr>
<td class="metric-label"><strong>Security layers</strong></td>
<td>4 facets (PII, secrets, XSS, compliance)</td>
<td>Same detection engine</td>
<td>23 security layers</td>
<td>630 patterns (21 categories)</td>
<td>31 frameworks</td>
</tr>
<tr>
<td class="metric-label"><strong>Data collection</strong></td>
<td>Zero</td>
<td>Zero</td>
<td>Zero (self-hosted)</td>
<td>Zero (air-gapped)</td>
<td>Zero (self-hosted)</td>
</tr>
<tr>
<td class="metric-label"><strong>Open source</strong></td>
<td>✅ Apache 2.0</td>
<td>✅ Apache 2.0</td>
<td>✅ Apache 2.0</td>
<td>✅ Apache 2.0</td>
<td>✅ Apache 2.0</td>
</tr>
</tbody>
</table>

<!-- ============================================================
     WHY AEGISGATE — Key Differentiators
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">Why AegisGate?</h2>

<div class="card-grid card-grid-2x2">

<div class="card">
<h3>🔒 Zero Data Collection</h3>
<p>Every product runs on your machine or your infrastructure. No telemetry. No analytics. No phone-home. Your prompts never leave your control.</p>
</div>

<div class="card">
<h3>🎯 Deterministic Detection</h3>
<p>Regex + MITRE ATLAS-mapped detection runs locally in your browser and on your infrastructure. No cloud calls. (Neural ML detection was withdrawn 2026-11-23 after a training-corpus label audit failure; see <a href="/changelog/">changelog</a>.)</p>
</div>

<div class="card">
<h3>🏗️ Self-Hosted, No Lock-In</h3>
<p>Platform is a single 19.1MB Go binary. Deploy in 60 seconds with Docker. Air-gapped deployment supported. No SaaS dependency, no vendor lock-in.</p>
</div>

<div class="card">
<h3>📊 Proven at Scale</h3>
<p>5,000 concurrent virtual users, 28,000 requests per second, 0% errors. 11,654+ tests passing. 31 compliance frameworks. 11 SIEM platforms. 4 SOAR integrations.</p>
</div>

</div>

<!-- ============================================================
     VERIFIABLE SECURITY COMPETITIVE MATRIX
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">Verifiable Security vs. Competitors</h2>

<p style="text-align:center; color:#888; font-size:1.1rem; margin-bottom:40px;">The five pillars no competitor can replicate.</p>

<table class="comparison-table">
<thead>
<tr>
<th>Capability</th>
<th>AegisGate</th>
<th>Competitor A</th>
<th>Competitor B</th>
<th>Competitor C</th>
</tr>
</thead>
<tbody>
<tr>
<td class="metric-label"><strong>Per-agent cryptographic identity</strong></td>
<td>✅ ECDSA P-256</td>
<td>❌ Anonymous</td>
<td>❌ API key only</td>
<td>⚠️ Shared service account</td>
</tr>
<tr>
<td class="metric-label"><strong>Crowdsourced threat intelligence</strong></td>
<td>✅ Network effect</td>
<td>❌ Isolated</td>
<td>❌ Vendor-curated only</td>
<td>❌ None</td>
</tr>
<tr>
<td class="metric-label"><strong>AI bill of materials</strong></td>
<td>✅ CycloneDX 1.6+</td>
<td>❌ Software SBOM only</td>
<td>❌ No</td>
<td>❌ No</td>
</tr>
<tr>
<td class="metric-label"><strong>Executive compliance reports</strong></td>
<td>✅ Signed PDF</td>
<td>❌ Dashboard only</td>
<td>⚠️ CSV export</td>
<td>❌ No</td>
</tr>
<tr>
<td class="metric-label"><strong>Offline verification</strong></td>
<td>✅ Yes (OpenSSL)</td>
<td>❌ Requires login</td>
<td>❌ Requires login</td>
<td>❌ N/A</td>
</tr>
<tr>
<td class="metric-label"><strong>Air-gap deployment</strong></td>
<td>✅ Full support</td>
<td>❌ Cloud-only</td>
<td>❌ Cloud-only</td>
<td>⚠️ Limited</td>
</tr>
<tr>
<td class="metric-label"><strong>Open source</strong></td>
<td>✅ Apache 2.0</td>
<td>❌ Proprietary</td>
<td>❌ Proprietary</td>
<td>❌ Proprietary</td>
</tr>
</tbody>
</table>

<!-- ============================================================
     BY THE NUMBERS
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">By the numbers</h2>

<div class="card-grid card-grid-3">
<div class="card text-center">
<h3 style="font-size:2.5rem; color:#38bdf8;">10</h3>
<p>AI chat tools Lens protects</p>
</div>
<div class="card text-center">
<h3 style="font-size:2.5rem; color:#f59e0b;">630</h3>
<p>Deterministic detection patterns</p>
</div>
<div class="card text-center">
<h3 style="font-size:2.5rem; color:#10b981;">0</h3>
<p>False positives by design — deterministic detection (ML withdrawn 2026-11-23)</p>
</div>
<div class="card text-center">
<h3 style="font-size:2.5rem; color:#38bdf8;">31</h3>
<p>Compliance frameworks mapped</p>
</div>
<div class="card text-center">
<h3 style="font-size:2.5rem; color:#f59e0b;">28,000</h3>
<p>Requests per second sustained</p>
</div>
<div class="card text-center">
<h3 style="font-size:2.5rem; color:#10b981;">&lt;1ms</h3>
<p>Regex detection latency</p>
</div>
</div>

<!-- ============================================================
     GET STARTED — Quick CTAs by product
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">Get started in 60 seconds</h2>

<div class="card-grid-2x2">

<div class="card text-center" style="border-color:#38bdf8;">
<h3>🛡️ Install Lens</h3>
<p>Free browser extension. Chrome or Firefox.</p>
<p><a href="https://chromewebstore.google.com/detail/aegisgate-lens/lkioinepjpjfdhiggaomoafnhagfcjip" class="btn btn-primary">Chrome Web Store →</a>
<a href="https://addons.mozilla.org/en-US/firefox/addon/aegisgate-lens/" class="btn btn-primary">Firefox Add-ons →</a></p>
</div>

<div class="card text-center" style="border-color:#f59e0b;">
<h3>⚡ Download Rampart</h3>
<p>Free local proxy + IDE plugin. macOS, Linux, Windows.</p>
<p><a href="https://github.com/aegisgatesecurity/aegisgate-rampart/releases/tag/v0.13.0" target="_blank" rel="noopener noreferrer" class="btn btn-primary">GitHub Releases →</a></p>
<p style="font-size:0.85rem; color:#888;">VS Code, JetBrains, Neovim, any LSP editor</p>
</div>

<div class="card text-center" style="border-color:#06b6d4;">
<h3>🔌 Run MCP Server</h3>
<p>Single Go binary. Docker or bare metal. Zero dependencies.</p>
<div class="command-box">
<button class="copy-btn">Copy</button>
<pre>docker run -d -p 3000:3000 \
  ghcr.io/aegisgatesecurity/aegisgate-mcp:1.10.0</pre>
</div>
<p><a href="https://github.com/aegisgatesecurity/aegisgate-mcp/releases/tag/v1.10.0" target="_blank" rel="noopener noreferrer" class="btn btn-primary">GitHub Releases →</a></p>
<p style="font-size:0.85rem; color:#888;">Streamable HTTP, TCP, or stdio transport</p>
</div>

<div class="card text-center" style="border-color:#007ec6;">
<h3>🔬 Run Scanner</h3>
<p>Static analysis for AI artifacts. CLI, GitHub Action, or Docker.</p>
<div class="command-box">
<button class="copy-btn">Copy</button>
<pre>aegisgate-scanner scan ./training-data/</pre>
</div>
<p><a href="https://github.com/aegisgatesecurity/aegisgate-scanner/releases/tag/v0.9.2" target="_blank" rel="noopener noreferrer" class="btn btn-primary">GitHub Releases →</a>
<a href="/scanner/" class="btn btn-secondary">Quick start guide →</a></p>
<p style="font-size:0.85rem; color:#888;">630 patterns · SARIF output · CI/CD ready</p>
</div>

</div>

<!-- ============================================================
     LINKS & RESOURCES
     ============================================================ -->

<h2 style="text-align:center; margin-top:60px;">Explore further</h2>

<div class="card-grid card-grid-2x2">

<div class="card">
<h3>📖 Documentation</h3>
<ul>
<li><a href="/docs/">Full documentation</a> — architecture, API, deployment, configuration</li>
<li><a href="/docs/executive-brief/">Executive brief</a> — one-page overview for CISOs and CIOs</li>
<li><a href="/trust-framework/">Trust Framework</a> — per-agent identity, capability contracts, trust scoring</li>
<li><a href="/federated-ioc/">Federated IOC Store</a> — crowdsourced AI threat intelligence</li>
<li><a href="/aibom/">AIBOM Generator</a> — AI bill of materials for EU AI Act</li>
<li><a href="/ciso-digest/">CISO Posture Digest</a> — executive compliance reports</li>
</ul>
</div>

<div class="card">
<h3>🔗 Product Pages</h3>
<ul>
<li><a href="/lens/">Lens</a> — browser extension for AI chat protection</li>
<li><a href="/rampart/">Rampart</a> — local proxy + IDE plugin for developers</li>
<li><a href="/mcp/">MCP</a> — secure MCP server framework with 23 security layers</li>
<li><a href="/scanner/">Scanner</a> — AI artifact static analysis (630 deterministic patterns)</li>
<li><a href="/platform/">Platform</a> — enterprise gateway with verifiable security</li>
<li><a href="/docs/comparison/">Competitive comparison</a> — 7 competitors, 31 frameworks</li>
</ul>
</div>

<div class="card">
<h3>📚 Research & Publications</h3>
<ul>
<li><a href="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652138" target="_blank" rel="noopener noreferrer">SSRN Whitepaper</a> — <em>AegisGate: A Multi-Layered Security Architecture for AI Agent Communication</em></li>
<li><a href="/blog/">Blog</a> — case studies, technical deep dives, threat analysis</li>
<li><a href="/blog/">Case studies</a> — real-world scenarios across industries</li>
<li><a href="/tech/">Technical architecture</a> — seven-pillar deep dive</li>
<li><a href="/docs/executive-brief/">Executive brief</a> — one-page overview for CISOs and CIOs</li>
</ul>
</div>

<div class="card">
<h3>🛡️ Security & Compliance</h3>
<ul>
<li><a href="/cve/">CVE Feed</a> — AegisGate vulnerability disclosures</li>
<li><a href="/atlas/">ATLAS coverage</a> — MITRE ATLAS technique mapping</li>
<li><a href="/compliance/">Compliance docs</a> — HIPAA, SOC 2, EU AI Act, FedRAMP</li>
<li><a href="/changelog/">Changelog</a> — version history and release notes</li>
<li><a href="/tech/">Technical architecture</a> — seven-pillar deep dive</li>
</ul>
</div>

<div class="card">
<h3>💬 Community</h3>
<ul>
<li><a href="https://github.com/aegisgatesecurity" target="_blank" rel="noopener noreferrer">GitHub</a> — all 6 repos, Apache 2.0</li>
<li><a href="https://discord.gg/cvJ4QcY9B" target="_blank" rel="noopener noreferrer">Discord</a> — live community & crisis support</li>
<li><a href="https://t.me/+imsWrOY4QpcxYzIx" target="_blank" rel="noopener noreferrer">Telegram</a></li>
<li><a href="https://x.com/aegisgate" target="_blank" rel="noopener noreferrer">X / Twitter</a></li>
<li><a href="https://mastodon.social/@aegisgate" target="_blank" rel="noopener noreferrer">Mastodon</a></li>
<li><a href="https://github.com/aegisgatesecurity/aegisgate-platform/discussions" target="_blank" rel="noopener noreferrer">GitHub Discussions</a></li>
<li><a href="mailto:support@aegisgatesecurity.io">support@aegisgatesecurity.io</a></li>
<li><a href="mailto:security@aegisgatesecurity.io">security@aegisgatesecurity.io</a></li>

</ul>
</div>

</div>

---

## 💝 Support AegisGate

AegisGate is 100% open-source, built and maintained by a solo developer. If these tools have helped your team secure AI interactions, consider supporting the project:

<a href="https://github.com/sponsors/aegisgatesecurity" target="_blank" rel="noopener noreferrer" class="btn btn-primary">❤️ Sponsor on GitHub</a>

Every dollar goes directly to development, CI/CD infrastructure, and keeping all five products free and open source (Apache 2.0).
