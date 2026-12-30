---
title: "Acknowledgments"
description: "Researchers who reported vulnerabilities to AegisGate Security, credited per our public disclosure policy."
date: 2026-12-29
draft: false
---

# Acknowledgments

We thank the security researchers who reported vulnerabilities to AegisGate
Security. Credit is published here and in the code, per our
[disclosure policy](/security/) and
[researcher recognition policy](/security/#researcher-recognition).

## Credited reports

| Researcher | Report | Fix |
|---|---|---|
| **Sri Charan** ([@Char0n1507](https://github.com/Char0n1507)) | Unauthenticated route families on the AegisGate platform (CWE-306 / CWE-862) — four route families bypassed authentication via a license-gate mount, including unauthenticated evidence-manifest creation. | Platform v6.2.2, same-day. [GHSA-46cp-h6c5-qmf4](https://github.com/aegisgatesecurity/aegisgate-platform/security/advisories/GHSA-46cp-h6c5-qmf4) |
| **kta1kri** | Arbitrary file read on the embedded MCP server (bind-all-interfaces, allow-all file tools, plus prefix-bypass, grep option-injection, and compose posture findings across four retest rounds). | Platform v6.2.3–v6.2.5, same-day, closed after reporter retest. [GHSA-4cxw-q46q-c9xh](https://github.com/aegisgatesecurity/aegisgate-platform/security/advisories/GHSA-4cxw-q46q-c9xh) |
| **[Ryvx](https://ryvx.dev)** (Harry) | Website security check of aegisgatesecurity.io, December 2026: four findings, every one proved with a request — all four verified against our own configuration and fixed same-day (CSP-blocked admin CMS, year-cached 404s, this page's missing 404, and the split Google Fonts policy). | Site commit same-day; full retest with a scoped, time-boxed WAF exception. |

Both researchers verified their fixes on the released versions before the
advisories were finalized, and both are credited in the regression tests that
now pin the fixed behavior.

## Reporting

Found something? Read the
[disclosure policy](/security/) — the short version: report to
`security@aegisgatesecurity.io`, we verify in code before anything else, credit
is public and in-repo, and every reporter gets a signed
[Security Receipt](/security/#researcher-recognition) on request.
