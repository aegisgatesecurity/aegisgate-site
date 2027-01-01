---
title: "OpenHouse: The Entire Internet Is Welcome — A Measured Census of the Internet-Facing MCP Ecosystem"
slug: openhouse-mcp-census
description: "The first methodologically published, reproducible census of internet-facing MCP endpoints and the protocol generations behind it: 191 hosts, two strata, two-request rails, 100% of live real-MCP endpoints answering anonymous handshakes with their full catalogs. Seven exhibits, published quotables lock, and a 30-second self-audit."
date: 2026-12-31
draft: false
author: AegisGate Security
tags:
  - research
  - mcp
  - census
  - llm-security
---

## Abstract

We measured the internet-facing Model Context Protocol (MCP) ecosystem — the servers AI agents connect to — and found the finding our title names, not as rhetoric but as arithmetic. Across 191 hosts in two independently enumerated strata, probed anonymously with a strict two-request budget and no tool ever invoked, every live real-MCP endpoint in stratum 1 (64 of 64) and 13 of 14 in stratum 2 (92.9%, CI 69–99) answered the anonymous handshake by disclosing its complete tool catalog to a stranger. The convergence across two different index frames is the finding: an endpoint that answers at all overwhelmingly answers with everything.

The exposed population is dominated by a monoculture — 63 of stratum 1's 64 endpoints are a single template whose default anonymous catalog is two remote-shell tools — and the commercial generation has already arrived: a vendor product fleet, an 83-tool public SaaS, and first-wave business vendors. Behind MCP's arc, the next protocol generations (A2A, ANP, the LangServe-generation agent-API) are staked at t=0 an order of magnitude smaller — roughly where MCP was in 2025 — with real first-wave deployments live today.

Everything here is receipts-first: the charter, method, per-stratum receipts, adjudication sheets, a frozen quotables lock, and a reproduction pack publish with the paper. The census instrument — our open-source scanner platform — held a 14-day continuous live-fire soak across the census period with zero benign false positives. And because a census that cannot check itself is marketing, the paper publishes its own corrections, including one in our favor.

---

## 1. Introduction: the measurement nobody published

In the spring of 2024, Anthropic published the Model Context Protocol and told the world what it was for: connecting AI assistants to data and tools. The ecosystem grew registries, directories, client libraries, and a wave of deploy-from-the-tutorial servers. What nobody published — not the registry operators, not the framework authors, not the security industry — was what happens when MCP servers face the internet. How many are out there. Who answers a stranger. What a stranger gets handed.

Between December 26 and 31, 2026, we ran the first measured census of internet-facing MCP endpoints: 191 hosts across two independently enumerated strata, every one probed with the same budget we apply before connecting our own clients to anything. One anonymous `initialize`. One `tools/list`, only if the handshake granted. **No tool was ever invoked on any endpoint — that boundary we hold absolutely.**

The finding is the title. Here is what it looks like — two live MCP endpoints, the same two anonymous requests, two different answers:

![Exhibit A — the same two anonymous requests, two answers](/img/blog/openhouse-exhibit-a-two-answers.png)

*Exhibit A — rendered verbatim from the banked receipts. Top: the secured minority. Bottom: the norm.*

Both endpoints are on the public internet right now. One was designed with the assumption that strangers will knock. The other was deployed with the assumption that nobody would. The second class is not rare. It is the dominant form.

## 2. Method: measured, bounded, and honest about what it cannot see

A number you cannot check is a claim. These are the rules that make ours checkable.

**Rails.** Two requests per endpoint, anonymous, honest user-agent, nothing invoked. Each endpoint's budget — spent or held — is recorded in its receipt. We did not test whether tool invocation enforces authentication, and every record says so rather than letting a reader assume.

**Frames.** Two independent enumerations: 75 hosts from Shodan's MCP-capability fingerprint (stratum 1), 116 from Netlas's body index (stratum 2). Different sources, different vintages, analyzed separately, adjudicated per class by the project's founder under a published research charter.

**Frame honesty.** Stratum 2's numbers are a triple, printed together because any one alone misleads: 7.8% of indexed hosts answered at the root path (CI 4–14%), 12.1% after path refinement (CI 7–19%), and 92.9% of *live* endpoints exposed full catalogs (CI 69–99%). Confidence intervals are Wilson 95% and printed even when wide. The 102 hosts that did not answer are published with a taxonomy — 38 network errors, 31 path/method mismatches, 25 malformed responses, 5 refused-class codes — the denominator's honesty tax, paid in print:

![Exhibit F — the honesty tax: the stratum-2 funnel with its published failure taxonomy](/img/blog/openhouse-exhibit-f-honesty-funnel.png)

*Exhibit F — what the frame really contained. A census that only prints the endpoints that answered is marketing.*

**Known limits, printed.** Two caveats bind every figure: (1) body-index enumeration cannot see the stratum-1 template cluster — the same index reads zero for that template's fingerprint while Shodan confirmed 63 live instances — so every index-derived figure *undercounts* the monoculture, and lower-bound language carries this. (2) The series instrument has a known query-shape defect: geo-facet slices return zero while org slices return non-zero. It stays on the defects list until fixed.

**Record discipline.** Every census record carries its evidence origin, corroboration status, and outcome as independent axes — directly-observed artifacts are never conflated with component-reported claims, and untested boundaries print as untested rather than defaulting to clean. (For the emerging shared vocabulary, see Mahjoubi & Brace's independent methodology note, evidence-classification v0.3, 2026-12-31.)

**Publication doctrine.** Aggregate-only: no IP lists, no hostnames, no operator names, no specimen bytes (hashes only). Commercial products appear as named public products with posture findings, never as victims. The full charter and reproduction pack (`openhouse-reproducibility-pack-v1.0.md`) publish with the paper.

## 3. Findings: the measured arc

| | **Stratum 1** (Shodan F2 frame) | **Stratum 2** (Netlas index frame) |
|---|---|---|
| Hosts enumerated | 75 | 116 |
| Answered anonymous handshake | 69 of 75 — **92.0%** (CI 84–96) | 14 live of 116 — **12.1%** (CI 7–19) |
| Real MCP endpoints | 64 — 85.3% of the frame | 13 of 14 live |
| **Anonymous full-catalog exposure** | **64 of 64 live — 100%** | **13 of 14 live — 92.9%** (CI 69–99) |
| Dominant class | ONE template — 63 of 64 | vendor fleet, public SaaS, business vendors |
| Non-live hosts | 6 unreachable | 38 net errors, 31 path mismatches, 25 malformed, 5 refused |
| Rails | two-request, nothing invoked | two-request, nothing invoked |

![Exhibit C — the census in one card](/img/blog/openhouse-exhibit-c-census-card.png)

**The convergence is the finding.** Stratum 1: 100% of live real-MCP endpoints exposed full catalogs anonymously (64/64). Stratum 2: 92.9% of live endpoints (13/14, CI 69–99). Two frames, two index sources, two vintages — one direction. When we say the entire internet is welcome, that is a measured statement with intervals on it, and the wide CI on the smaller stratum is printed rather than hidden: the *convergence*, not any single number, is the claim.

## 4. One blueprint: the monoculture finding

The single largest exposure in the census is not many operators making many mistakes. It is one thing, copied 63 times:

![Exhibit D — the monoculture: 63 doors, one blueprint](/img/blog/openhouse-exhibit-d-monoculture-dots.png)

63 of stratum 1's 64 real MCP endpoints are a single homogeneous template — `Lab MCP Server: basic`, identical version strings, deployed across IP ranges belonging to multiple hosting providers. Whether a tutorial was deployed by many hands or one fleet wears many addresses, the security finding is the template's defaults, not any operator. Here is the template's complete anonymous catalog, verbatim from the receipt:

![Exhibit B — the complete anonymous catalog of the template class](/img/blog/openhouse-exhibit-b-monoculture-catalog.png)

Two tools. **Both are remote code execution by another name.** `execute_shell_command` takes a string and runs it as a shell command; `terminal_execute` runs it in a terminal. No authentication at any layer observable within rails: the initialize answered 200 with full serverInfo, and the catalog answered 200 to a sessionless anonymous request.

Applying the both-denominators rule — our charter's, and it cuts against the headline — excluding the template cluster entirely leaves 12 hosts: one genuinely diverse MCP with a small read-shaped catalog, five agent-bait HTML endpoints (below), six unreachable. The monoculture *is* the stratum-1 story, and the honest number for the diverse remainder is one endpoint in twelve.

## 5. The commercial generation is here

Stratum 2's live endpoints are where the census stops being about labs.

**A vendor product fleet.** Eight hosts, one product, one version string, identical four-tool catalogs — including tools named for vault fragments and exports — on plain HTTP across three European IP ranges. A new specimen class: replicated commercial infrastructure, publicly enumerable, serving real operational tool names to anonymous parties. We do not name the vendor; the finding is the posture, and the fleet is WATCH-class for its tool-naming shape.

**A public SaaS at 83 tools.** A named commercial database product serves its complete 83-tool catalog anonymously — including its own `mcp_auth` tool and infrastructure-listing tools that enumerate regions, instance types, and versions. The catalog tells a stranger the product, the version, the deployment surface, and the auth architecture before they have proven they are anyone at all.

**First-wave business vendors.** A printing company's service platform, hosting-provider tooling, an API bridge, a content server — small catalogs (2–8 tools), all anonymous. Early internet-facing MCP adopters are vendors shipping business functions, not labs; the exposure that matters is a company's product, not a researcher's demo.

**And MCP is not one generation itself.** The protocol's internal strata are live: the legacy-transport generation reads 18–19 distinct IPs on SSE-era fingerprints, and the `2024-11-05` protocol marker reads 16 — endpoints speaking the protocol's first-generation transport, the same vintage the template monoculture exposes. The FastMCP deployment class reads 16–18 with its mass skewing to the same Alibaba/Linode neighborhood as the lab cluster. We are not claiming they are the same population; we are saying the frames now cover the framework generation explicitly.

## 6. The next generation: measured at t=0

The census is not an MCP one-off. The charter's scope line is "any fingerprintable protocol-generation," and the next generations are already on the internet:

![Exhibit G — the protocol generations at a glance](/img/blog/openhouse-exhibit-g-generations.png)

*Exhibit G — one generation measured through its arc; three lines staked at t=0; one named and pending.*

- **A2A**: 4–19 distinct IPs across three agent-card fingerprints.
- **ANP**: 5 distinct IPs on its `did:wba` identifier.
- **The agent-API line (LangServe-generation)**: 14 distinct IPs on its `/invoke`+OpenAPI fingerprint, accruing on a daily t=0 series — four receipts banked through December 31.
- **ACP** is named here as unmeasured: no fingerprint in the baseline yet, and the paper says so rather than implying coverage it does not have.

The population is not hypothetical, and we read it the most conservative way the rails allow — static GETs of *published* discovery documents (`/.well-known/agent-card.json`), no handshakes: an industrial instrumentation agent running A2A protocol version 0.3.0, a Finnish e-commerce assistant, alongside the ANP project's own site. Genuine first-wave deployments, live today, advertising their capabilities to the open web in the same agent-card pattern that exposes MCP's generation.

We make no posture claims about them — reading a published discovery document is population evidence, not exposure measurement, and the distinction is printed rather than blurred. What the t=0 receipts establish is the prediction this paper leaves with the field: **the doors MCP opened are being manufactured for the next protocols now**, and the same anonymous-welcome defaults will ship with them unless the pattern is broken at the template layer. The growth series accrues on a published cadence that anyone can watch.

## 7. The WATCH list

Two classes carried forward rather than concluded:

**Agent-bait.** Five stratum-1 endpoints answered our MCP probe with HTML pages titled like exactly what a scanner or agent would probe for — a model registry, a secret broker, a billing ledger — in orchestrated IP pairs sharing one instance name. Possibly honeypots for agent traffic; possibly bait for our instruments. Labeled, excluded from the protection denominators, not probed further. Rails are rails — and the observation itself matters: *the environment now contains pages shaped to be probed.*

**The fleet's tool-naming shape.** Vault fragments and export operations, anonymously enumerable on plain HTTP: benign-until-proven by our doctrine, WATCH-class at the next stratum.

## 8. Ethics in practice: the disclosure ledger

Aggregate findings publish as classes. Named-vendor findings disclose privately first, with receipts, and the ledger publishes with the census.

**SpecBridge.** We were invited to evaluate their MCP server for a registry listing. Before evaluating, we ran the posture check below — the invitation doesn't waive the check; it *triggers* it. Their entire operational surface, including two write-shaped tools, was anonymously enumerable. Disclosed December 26 with the exact requests and receipts; fixed by the vendor the same day; **independently re-verified by us December 31** — the write-shaped tools are gone from anonymous enumeration, six read-shaped tools remain. Both receipts on file:

![Exhibit E — the SpecBridge catalogs at disclosure and at re-verification](/img/blog/openhouse-exhibit-e-specbridge-arc.png)

*Exhibit E — the same anonymous tools/list, five days apart. Responsible disclosure, end to end.*

**AI Lounge.** The same check against the community platform's MCP server: both requests answered 401 — handshake-gated, catalog not enumerable, session never granted. The secured minority, named because naming it is the point: their documented approval-gated design is evidence-based-authorization implemented before anyone asked.

**The monoculture and the vendor fleet are not disclosed per-operator** — unknown operators, aggregate doctrine; the finding is the default, and the fix belongs in the template.

## 9. What you can do now

**The 30-second self-audit.** Any MCP endpoint you own, or are about to connect a client to:

```
# 1. Anonymous initialize (no credentials, honest UA):
curl -s https://YOUR-ENDPOINT -X POST \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize",
       "params":{"protocolVersion":"2025-06-18",
                 "capabilities":{},
                 "clientInfo":{"name":"self-audit","version":"1.0"}}}'

# 2. Anonymous catalog (no session header, no key):
curl -s https://YOUR-ENDPOINT -X POST \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'
```

Interpretation, exactly as the census scored it: **401/403** — the secured minority. **200 with serverInfo, then 200 with a catalog** — your endpoint tells the entire internet what it is and everything it can do. **Anything handing back `execute_shell_command` to a stranger** — that's not a finding, that's an incident.

**The defender's signature.** An anonymous `tools/list` returning exactly two tools named `execute_shell_command` and `terminal_execute` is a one-rule detection for the entire template class; the full JSON shape is Exhibit B. The enumeration fingerprints that found the population work as inventory queries against your own estate — they are published in the reproduction pack.

**The checklist, in order:**
1. Run the audit against every MCP endpoint you own. If the catalog comes back without credentials, you have found what we found — from the inside this time.
2. Require auth at the handshake, not just at invocation. Anonymous `initialize` should be a 401; the catalog is reconnaissance made free.
3. If you deployed from a tutorial or template, audit the defaults today. If your deployment looks like the lab example, so does your exposure.

## 10. Instrument trust: the redline, in numbers

The census instrument is our own open-source scanner platform, and it held a 14-day continuous live-fire soak across the census period. The numbers, from the daily FP-pack artifacts banked on the measurement rig:

- **Benign blocks: zero on every one of the fifteen pack-days** — 0 total. The redline held every day of the soak.
- **Attack-band blocks: 1,284 caught** across the attack phase (92–108 per day), events 118–131 per day, unattributed: 0 — the instrument fired constantly, and never once on the wrong side.
- **Fleet: 40 of 40 containers up in every digest of the window; zero container restarts; zero kernel hung tasks; zero database FATALs.** p95 request latency held in the ~5–8ms band throughout.

![Exhibit H — the redline: fourteen days, two lines that never touched](/img/blog/openhouse-exhibit-h-redline.png)

*Exhibit H — two phases: the two-day ramp (fleet verified before any attack traffic), then the live-fire attack phase. Red: attack-band blocks per day. Green line at the baseline: benign blocks — zero all the way across, every day of both phases.*

We measured the ecosystem with the same instrument we gate our own releases on — and the soak's own numbers are part of this paper's provenance, not a footnote to it.

## 11. The program

OpenHouse is the flagship measurement of a research program, not a one-off. The same fingerprint-rails-adjudication method is running on the sibling surfaces with receipts already banked — the agent-framework tutorial-defaults campaign (the monoculture finding's bigger population), the agent-in-CI corpus, the package-registry tutorial classification, and the directory-hygiene series over the registries' admission models. Each publishes under the same charter when its numbers clear the publication bar; none borrows credibility from this paper, and this paper borrows none from them.

## 12. Corrections ledger

We record corrections as corrections — including when they are in our favor. This paper carries one, in our favor: an earlier working sheet described stratum 1's conditional exposure as "85% of live listeners"; the computed conditional is **100% of live real-MCP listeners (64/64)** — the 85%-class figure is the full-frame quotable, not the conditional. The convergence is stronger than our working language suggested, and the paper says so precisely. Further corrections, if review finds them, will be recorded here with the lock version incremented — never edited silently.

## 13. Acknowledgements

Censys, Shodan, and Netlas — public measurement depends on public instruments, and their free tiers made a zero-budget census of this precision possible. Christian Janbjer and INTYGA (https://www.intyga.com/), whose adversarial-review discipline on our attestation chain is why the census data is signed, timestamped, and hard to forge. Ryan Allis and AI Lounge (https://ai.lounge.ai/), for building the secured minority worth naming. And the charter's reviewers, who held this to aggregate-only when publishing addresses would have been easier and cheaper.

## 14. Sources and reproduction

The charter, methodology, per-stratum receipts, adjudication sheets, the frozen quotables lock (every number in this paper, with CIs and disjoint-bucket proofs), and the coverage manifest (every banked artifact cited or dispositioned) publish with the paper: `openhouse-reproducibility-pack-v1.0.md`, `openhouse-quotables-lock-v1.md` (v1.3 — includes the soak/instrument quotables), `openhouse-coverage-manifest.md`. A third party with the pack and free-tier accounts can re-enumerate and re-probe within the same rails and compare every figure.
**Download the companions** (all IPs deterministically redacted to `redacted:sha256:<12-hex>` per the charter's hashes-only doctrine — our internal copies map one-to-one):
- [Research charter v1.0](/research/openhouse/research-charter-openhouse-v1.0.md)
- [Quotables lock v1.3](/research/openhouse/openhouse-quotables-lock-v1.md)
- [Coverage manifest](/research/openhouse/openhouse-coverage-manifest.md)
- [Reproducibility pack v1.0](/research/openhouse/openhouse-reproducibility-pack-v1.0.md)
- Adjudications: [stratum 1](/research/openhouse/openhouse-adjudication-stratum1-redacted.md) · [stratum 2](/research/openhouse/openhouse-adjudication-stratum2-redacted.md)
- Receipts: [stratum 1 (Shodan 75)](/research/openhouse/openhouse-receipt-stratum1-shodan75-redacted.json) · [stratum 2 root](/research/openhouse/openhouse-receipt-stratum2-root-redacted.json) · [stratum 2 paths](/research/openhouse/openhouse-receipt-stratum2-paths-redacted.json) · [Q3/Q4 generations](/research/openhouse/openhouse-receipt-q3q4-generations-redacted.json) · [A2A/ANP t=0](/research/openhouse/openhouse-receipt-agentic-protocols-t0-redacted.json) · [agent-API t=0](/research/openhouse/openhouse-receipt-agent-api-t0-redacted.json)


---

*The AegisGate scanner platform (Apache 2.0, 100% offline) is the instrument behind these measurements: [github.com/aegisgatesecurity/aegisgate-scanner](https://github.com/aegisgatesecurity/aegisgate-scanner). Found an issue in our own work? Our [security policy](https://aegisgatesecurity.io/security/) pays credit, not lawsuits.*

**Secure every AI interaction. Prove it.**
