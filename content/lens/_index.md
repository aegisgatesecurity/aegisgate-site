---
title: "AegisGate Lens — Free Privacy-First Browser Protection for AI Tools"
description: "Free browser extension (Chrome and Firefox) that detects PII, secrets, XSS, compliance risks, and adversarial prompt injections before you send to 10 AI chat tools. 100% on-device, zero data collection."
type: "landing"
mermaid: true
---


<div class="ml-notice">
<strong>⚠ Notice — 2026-11-23: ML detection withdrawn.</strong> All detection-rate, catch-rate, and false-positive figures on this page that derive from the neural threat model are void. The model was withdrawn after its training corpus failed an independent label audit. Deterministic (non-ML) detection is unaffected. See <a href="/changelog/">changelog</a>.
</div>

<!-- ============================================================
     TOP SECTION: FOR EVERYONE
     Plain language. No jargon. Install buttons.
     ============================================================ -->

> **🆕 AegisGate Lens v0.9.0 — released 2026-12-09.** Security fix: Lens for Business entitlement attestations now verify against an embedded trust keyset (fail-closed — forged, self-asserted attestations are rejected), with post-quantum ML-DSA-65 dual-verification and ECDSA fallback. [Install on the Chrome Web Store](https://chromewebstore.google.com/detail/aegisgate-lens/lkioinepjpjfdhiggaomoafnhagfcjip) (free, forever) or [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/aegisgate-lens/).

<div class="alert alert-info alert-center" style="font-size:0.9rem;">
<strong>Patent pending</strong> &mdash; detection pipeline technology (US Provisional App. No. 64/153,576).
> **📚 Published Research** — _"AegisGate: A Multi-Layered Security Architecture for AI Agent Communication"_ is live on [SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7652138).
</div>

<div class="alert alert-success alert-center">
<strong>🛡️ AegisGate Lens</strong> is <strong>free and stays free</strong> for individual use. No account required. No prompt text ever sent to any server.
<br><br>
<a href="https://chromewebstore.google.com/detail/aegisgate-lens/lkioinepjpjfdhiggaomoafnhagfcjip" class="btn btn-primary" style="margin-right:12px">Install for Chrome →</a>
<a href="https://addons.mozilla.org/en-US/firefox/addon/aegisgate-lens/" class="btn btn-primary">Install for Firefox →</a>
</div>

---

## What is Lens?

AegisGate Lens is a **free browser extension** that watches what you type into AI chat websites — ChatGPT, Claude, Gemini, Copilot, and 6 others. If you're about to accidentally send something sensitive, it warns you **before** you click send.

Think of it like a spellchecker for privacy — but instead of catching typos, it catches your Social Security number, credit card number, passwords, API keys, and other things you really don't want going to an AI company.

---

## Why do I need it?

Every time you paste something into ChatGPT or Claude, that text goes to a server you don't control. Once it's there, you can't unsend it.

**You might be leaking data without realizing it.** People accidentally paste:
- Their credit card number when asking an AI to "format this text"
- An email containing patient data when asking an AI to "summarize this"
- A database password when asking an AI to "debug this query"
- A contract with confidential terms when asking an AI to "review this"

Lens catches these **before they leave your browser** and gives you a chance to remove the sensitive data.

---

## See Lens in Action

<div class="video-container" style="max-width: 960px; margin: 2rem auto; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);">
<video controls preload="metadata" poster="/videos/lens/poster.jpg" style="width: 100%; display: block;">
<source src="/videos/lens/demo.mp4" type="video/mp4">
Your browser does not support the video tag.
</video>
</div>

<div style="text-align: center; margin: 1.5rem 0;">
<p style="color: var(--text-secondary); font-size: 1rem;">Watch how Lens detects PII, secrets, and prompt injection in real-time — all on-device.</p>
</div>

---

## What does it catch?

| Risk | Examples |
|------|----------|
| **Personal info (PII)** | Social Security numbers, credit card numbers, email addresses, phone numbers, passport numbers, bank routing numbers |
| **Passwords & secrets** | API keys (AWS, GitHub, OpenAI, Stripe), passwords, SSH private keys, OAuth tokens, database credentials |
| **Attack attempts** | Prompt injection — someone trying to trick the AI into ignoring its safety rules, leaking system instructions, or executing unauthorized actions |
| **Compliance violations** | Text that violates HIPAA, GDPR, PCI-DSS, EU AI Act, or other regulatory frameworks |
| **Malicious code** | XSS payloads — hidden `<script>` tags, event handlers, encoded attack vectors |

### Detection Architecture

{{< mermaid >}}
flowchart LR
    subgraph User["User Types Prompt"]
        A[AI Chat Input]
    end

    subgraph Lens["AegisGate Lens v0.9.0"]
        direction TB
        
        subgraph Facet1["PII Detection (77 patterns)"]
            F1[SSN, Email, Phone]
            F1a[Credit Card + Luhn]
            F1b[Passport, Tax ID]
        end
        
        subgraph Facet2["Secrets Detection (70 patterns)"]
            F2[AWS, GitHub, OpenAI]
            F2a[Stripe, Slack Tokens]
            F2b[RSA Keys, OAuth]
        end
        
        subgraph Facet3["XSS Detection (12 patterns)"]
            F3[Script Tags]
            F3a[Event Handlers]
            F3b[Polyglot Payloads]
        end
        
        subgraph Facet4["Compliance (96 patterns)"]
            F4[HIPAA, GDPR]
            F4a[PCI-DSS, EU AI Act]
            F4b[OWASP LLM Top 10]
        end
        
        subgraph Facet5["OT/ICS Protocols (9 patterns)"]
            F5[Modbus, DNP3, OPC-UA]
        end
        
        subgraph Facet6["Attack Patterns (65 patterns)"]
            F6[Instruction override, obfuscation]
            F6a[Exfiltration staging]
        end
        
        subgraph Facet7["ML Adversarial — WITHDRAWN 2026-11-23"]
            F7[CharCNN-BiLSTM (removed)]
            F7a[Model weights deleted]
            F7b[Regex-only detection]
        end
    end

    subgraph Result["Detection Result"]
        B{Threat Found?}
        C[Show Warning Banner]
        D[Allow Send]
    end

    subgraph Providers["Supported AI Tools"]
        E[ChatGPT]
        F[Claude]
        G[Gemini]
        H[Copilot]
        I[6 More...]
    end

    A --> Lens
    Facet1 --> B
    Facet2 --> B
    Facet3 --> B
    Facet4 --> B
    Facet5 --> B
    
    B -->|Yes| C
    B -->|No| D
    
    D --> Providers

    style Facet1 fill:#1a1f2e,stroke:#38bdf8,stroke-width:2px
    style Facet2 fill:#1a1f2e,stroke:#38bdf8,stroke-width:2px
    style Facet3 fill:#1a1f2e,stroke:#38bdf8,stroke-width:2px
    style Facet4 fill:#1a1f2e,stroke:#38bdf8,stroke-width:2px
    style Facet5 fill:#1a1f2e,stroke:#22c55e,stroke-width:2px
    style B fill:#1a1f2e,stroke:#f59e0b,stroke-width:2px
{{< /mermaid >}}

### Privacy Architecture

{{< mermaid >}}
flowchart TD
    subgraph Browser["Your Browser"]
        L[Lens Extension]
        D[Detection Engine]
        B[Banner UI]
    end

    subgraph AIChat["AI Chat Website"]
        C[ChatGPT/Claude/Gemini]
    end

    subgraph External["External"]
        N[NO Network Calls]
        S[NO Servers]
        T[NO Telemetry]
    end

    L --> D
    D --> B
    B --> C
    
    D -.->|100% On-Device| N
    D -.->|Zero Data Collection| S
    D -.->|No Phone Home| T

    style L fill:#1a1f2e,stroke:#38bdf8,stroke-width:2px
    style D fill:#1a1f2e,stroke:#38bdf8,stroke-width:2px
    style N fill:#1a1f2e,stroke:#10b981,stroke-width:2px
    style S fill:#1a1f2e,stroke:#10b981,stroke-width:2px
    style T fill:#1a1f2e,stroke:#10b981,stroke-width:2px
{{< /mermaid >}}

---

## How does it work?

1. **You type a prompt** into ChatGPT, Claude, or any of the 10 supported AI chat tools
2. **Lens checks it locally** in your browser — nothing is sent anywhere, ever
3. **If it finds something sensitive**, a banner appears at the top of the page telling you what was found and why it matters
4. **You choose**: Cancel (don't send), Edit & Resend (you remove the sensitive parts yourself), or Send Anyway (it's your data)
5. **That's it.** No account, no signup, no settings to configure. It just works.

---

## Is it really private?

**Yes. Completely.** Here's what Lens does and doesn't do:

| ✅ Lens DOES | ❌ Lens does NOT |
|---|---|
| Check your text **in your browser** | Send your prompt text to any server |
| Warn you before you send sensitive data | Store your prompts or keystrokes |
| Work without an account | Track you across websites |
| Run 100% on your device | Collect analytics or telemetry |
| Respect your choice (send anyway is always an option) | Phone home with your data |
| Stay free, forever | Have a "Pro" tier or upsell |

Lens is 100% open source (Apache 2.0). You can read every line of code at [github.com/aegisgatesecurity/aegisgate-lens](https://github.com/aegisgatesecurity/aegisgate-lens).

---

## Install Lens

**It takes 10 seconds. No account needed.**

| Browser | Link |
|---------|------|
| **Google Chrome** | [Install from Chrome Web Store →](https://chromewebstore.google.com/detail/aegisgate-lens/lkioinepjpjfdhiggaomoafnhagfcjip) |
| **Mozilla Firefox** | [Install from Firefox Add-ons →](https://addons.mozilla.org/en-US/firefox/addon/aegisgate-lens/) |

**Supported AI tools (10):** ChatGPT, Claude, Gemini, Microsoft Copilot, DuckDuckGo, Perplexity, Mistral, Grok, DeepSeek, Meta AI

---

## What happens when Lens detects something?

When you're about to send sensitive data, Lens shows a warning banner at the top of the page. It looks like this:

> ⚠️ **AegisGate Lens detected potential risks in your prompt:**
>
> - 🔐 **Credit Card Number** — A 16-digit card number was detected. Sending this to an AI service may expose your financial data.
>
> **What would you like to do?**
> - **Cancel** — Don't send this prompt
> - **Edit & Resend** — Go back and remove the sensitive data yourself
> - **Send Anyway** — I understand the risks, send it

The banner is **non-blocking** — it doesn't prevent you from sending. It just makes sure you know what you're about to share. You're always in control.

---

<!-- ============================================================
     BOTTOM SECTION: FOR THE CURIOUS / TECHNICAL DETAILS
     Everything a developer or security engineer wants.
     ============================================================
-->

---

## For the Curious: Technical Details

The content below is for developers, security engineers, and anyone who wants to understand how Lens works under the hood.

<details>
<summary><strong>📖 Canonical facts (v0.9.0)</strong></summary>

Source: [aegisgate-lens repo](https://github.com/aegisgatesecurity/aegisgate-lens)

- **10 AI providers**: ChatGPT, Claude, Gemini, Copilot, DuckDuckGo, Perplexity, Mistral, Grok, DeepSeek, Meta AI
- **Detection facets**: 6 regex facets — PII (77), secrets (70), XSS (12), compliance (96), OT/ICS (9), attack (65) — 329 regex patterns. ~~ML adversarial (Char CNN-BiLSTM)~~ — withdrawn 2026-11-23 (docs/ML-WITHDRAWN.md)
- **922 automated Node tests** (907 pass, 0 fail; 15 ML perf/stress skip with weights withdrawn)
- ~~100% adversarial detection~~ — ML withdrawn 2026-11-23 (docs/ML-WITHDRAWN.md)
- **2.31% regex FPR** on 6,500 WildChat prompts (regex, unaffected); ~~81.8% ML benign pass-through~~ (withdrawn)
- ~~~5ms ML detection~~ — ML withdrawn 2026-11-23
- **100% on-device**, zero network egress by default
- **Lens for Business attestations are keyset-anchored** (v0.9.0): verification trusts only an embedded frozen keyset, fail-closed on unknown/mismatched keys — no self-asserted key is ever accepted
- **12 privacy non-negotiables**, Apache 2.0, zero external dependencies
- **Free, forever**

</details>

<details>
<summary><strong>🧠 How the 6-facet detection engine works</strong></summary>

Lens injects a content script into the 10 supported AI providers. As you type a prompt, the content script:

1. **Detects** with 6 regex facets (synchronous, ~0.3ms):
   - **PII**: SSN, email, phone, credit card (Luhn-validated), DOB, address, driver's license, passport, tax ID, bank account, IP address (77 patterns)
   - **Secrets**: API keys (AWS, GitHub, OpenAI, Stripe, Slack), RSA private keys, OAuth tokens, database credentials (70 patterns)
   - **XSS**: `<script>` tags, event handlers, `javascript:` URLs, SVG-based XSS, DOM clobbering, polyglot payloads (12 patterns)
   - **Compliance**: 96 patterns including OWASP LLM Top 10, MITRE ATLAS, EU AI Act, NIST CSF, ISO 27001, CCPA, LGPD, PIPEDA, POPIA
   - **OT/ICS protocols**: Modbus, DNP3, OPC-UA (9 patterns)
   - **Attack patterns**: instruction override, obfuscation, exfiltration staging (65 patterns)
2. ~~**Enriches** with on-device ML (asynchronous, ~5ms)~~ **— ML withdrawn 2026-11-23.** The on-device ML facet (Char CNN-BiLSTM) was removed after its training corpus failed a label audit. Lens runs regex detection only; deterministic detection is unaffected.
3. **Warns** via a non-blocking banner at the top of the page that explains what was detected, why it matters, and what to do about it (3 options: Cancel, Edit & Resend, Send Anyway).
4. **Never sends** your prompt to any server — not even opt-in. The only data Lens may send is anonymous, hashed metadata (detection category, no text) when you explicitly opt in to help improve detection.
5. **Stores nothing** by default. No keystroke logging, no prompt caching, no history.

See the [architecture overview](/lens/architecture/) for details on the 6-facet detection system.

</details>

<details>
<summary><strong>🔒 The 12 Privacy Non-Negotiables</strong></summary>

Lens **never** sends or stores:

1. ❌ Prompt text (input or output)
2. ❌ URLs
3. ❌ Page content
4. ❌ Personal identifiers (PII detected in your prompts is rewritten in your browser, never sent)
5. ❌ Account credentials
6. ❌ Browser fingerprinting
7. ❌ Cross-site tracking
8. ❌ AI provider metadata
9. ❌ Keystroke timing
10. ❌ Mouse movement
11. ❌ Session identifiers
12. ❌ IP addresses (when self-hosted) — only the Gateway server IP if you use the optional opt-in telemetry

If we ever change any of these, the change will be:
- Documented in [SECURITY.md](https://github.com/aegisgatesecurity/aegisgate-lens/blob/v0.9.0/docs/SECURITY.md)
- Disclosed in the release notes
- Announced via the [Lens GitHub Issues](https://github.com/aegisgatesecurity/aegisgate-lens/issues)

</details>

<details>
<summary><strong>🧪 What's new in v0.9.0</strong></summary>

- **🔐 Entitlement trust anchor (security fix)** — Lens for Business attestation verification was self-asserted (the verification key traveled inside the signed payload, so anyone could forge an attestation with any key). Verification now anchors to an embedded frozen keyset: payload-carried keys are ignored, unknown/mismatched keyIds fail closed to the unentitled state. Forged attestations are rejected; existing unanchored attestations degrade gracefully.
- **🧬 Post-quantum ML-DSA-65 dual-verify** — attestations verify an ML-DSA-65 (FIPS-204) leg when the browser's WebCrypto supports it (Chrome 155+), with ECDSA P-256 fallback for older browsers.
- **📡 PQC telemetry** — ML-DSA feature-detect result reported on IOC pulls (never blocks or fails a pull), feeding the Platform PQ-verify-ratio dashboard.
- **🔍 329 regex patterns** — PII (77), secrets (70), XSS (12), compliance (96), OT/ICS (9), attack (65). Deterministic, on-device, sub-millisecond.
- ~~**🧠 ML threat detector**~~ — WITHDRAWN 2026-11-23: the Char CNN-BiLSTM model was removed after a training-corpus label audit failure. See docs/ML-WITHDRAWN.md in the lens repo.
- **🔍 10 AI providers** — ChatGPT, Claude, Gemini, Copilot, DuckDuckGo, Perplexity, Mistral, Grok, DeepSeek, Meta AI.
- **📦 ~1.8MB** — Pure JS, no WASM, strict CSP: `script-src 'self'` only (4.2MB → ~1.8MB after ML weights removal).

</details>

---

## Resources

- 📜 **[Privacy Policy](/lens/privacy/)** — the full text of what Lens does and doesn't collect
- 🏗️ **[Architecture](/lens/architecture/)** — how the 6-facet detection system works
- 🔒 **[Security Model](/lens/security/)** — content security policy, ML withdrawal notice, vulnerability disclosure
- 📋 **[Changelog](/lens/changelog/)** — what changed in each version
- ⚖️ **[Lens vs Platform](/lens/compare/)** — when to use Lens alone, when to add Platform

---

## For enterprise teams

AegisGate Lens is the consumer-facing layer. The same team builds [AegisGate Platform](/platform/) — the server-side gateway that adds central policy management, team-wide analytics, MCP/A2A/ACP/RESPONSE protection, the Trust Framework, MITRE ATLAS enforcement, OWASP LLM Top-10, the EU AI Act Compliance Module, and SIEM export. The two products share the detection corpus.

| Use case | Recommendation |
|----------|----------------|
| Individual developers, security researchers, journalists, privacy-conscious users | **Lens alone** (free) |
| Teams of 2-10 who need a shared detection policy | **Lens + Platform** (free, self-hosted) |
| Enterprises needing SIEM, compliance modules, central policy | **Platform** (self-hosted, free) |

See [documentation](/docs/) for details.

---

**Built with privacy by the [AegisGate Security](/) team.** Report vulnerabilities to `security@aegisgatesecurity.io` (see [`SECURITY.md`](https://github.com/aegisgatesecurity/aegisgate-lens/blob/main/SECURITY.md) for the disclosure policy per [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116)).