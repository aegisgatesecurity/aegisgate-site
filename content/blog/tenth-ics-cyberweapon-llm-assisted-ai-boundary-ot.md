---
title: "The Tenth ICS Cyberweapon Was Probably LLM-Assisted. Where Does Your AI Boundary Sit in the OT Shop?"
date: 2026-12-20T16:30:00-06:00
draft: false
slug: tenth-ics-cyberweapon-llm-assisted-ai-boundary-ot
description: "Dragos just identified Turntag — the tenth ICS malware strain ever found — and assesses it was probably built with LLM assistance. The barrier to building industrial cyberweapons is collapsing at the AI boundary. Here's what that boundary needs to look like inside an OT organization, what we actually ship today, and what we won't claim."
tags: [ot-security, ics, ai-security, llm, critical-infrastructure]
author: Josh Colvin
---

Dragos reported this week that the number of known industrial-control-system malware strains has reached double digits. [Turntag](https://www.theregister.com/security/2026/12/19/never-before-seen-cyberweapon-used-in-us-water-system-attacks/5317848) — named by Dragos, used by the Iran-linked group it tracks as Struvite against internet-exposed Rockwell PLCs in US water systems — is the tenth ICS-specific cyberweapon ever discovered. Compare that to the billion-plus unique IT malware samples in circulation, and you can see the class is rare. But rarity is the wrong comfort: each of these tools took less effort to operationalize than the last, and Dragos's own assessment of this one is the line that should stop every OT shop cold: 400 lines of Python, no vulnerability needed, no credentials needed, just native protocol functions — and, in Dragos's words, *"they probably did use an LLM to help them build it."*

The barrier to building ICS cyberweapons is collapsing, and it is collapsing at the AI boundary.

## What Turntag actually did

Two waves, one week in July. The first compromised MicroLogix controllers and changed passwords and IP addresses — operators lost visibility and control. The second hit about 300 CompactLogix controllers with Turntag proper, and altered configured values on 97% of the targets it touched. The first wave removed the operators' view; the second targeted the process's integrity. And Dragos reports Struvite is doing reconnaissance again as of late November, so another operationalization is likely.

The defensive lesson from Dragos is straightforward and they said it plainly: the targeted controllers were reachable from the internet with security controls disabled. Don't expose PLCs. We have nothing to add to that and won't pretend otherwise — AegisGate is not an OT network device, and nothing we ship sits in front of a PLC.

But there is a second lesson for the OT shop, and it's the one this post is about.

## The AI boundary is already inside your facility

Your engineers are already using AI. Pasting controller configurations into an assistant to ask what a setpoint means. Asking a model to draft a Modbus read script or explain an alarm cascade. Running agentic workflows that summarize shift logs or draft work orders. Meanwhile the vendors you buy OT visibility from are putting AI agents into their own platforms — the analyst-facing assistants that now ship with modern OT monitoring tools. Every one of those interactions is a place where industrial protocol commands, controller configurations, and operational details cross an AI boundary.

That's the same boundary where the next Turntag gets drafted. The ACM's 2026 survey of industrial AI agents puts the failure mode precisely: an LLM misinterpreting a single DNP3 event code could trigger cascading failures, because none of these protocols were designed for AI interoperability. And the standards community is moving toward the same conclusion — an Internet-Draft for the Agent Trust Transport Protocol ([draft-sharif-attp-industrial-control-systems](https://datatracker.ietf.org/doc/draft-sharif-attp-industrial-control-systems/), an individual work-in-progress, no IETF standing) now specifies cryptographically authenticated agents and trust-gated gateways for Modbus, OPC UA, MQTT, and CoAP, with trust levels mapped to IEC 62443 — because the industry recognizes that agent-to-actuator command paths are "a real and exercisable attack surface, not a projection."

Standards will authenticate the agent at the protocol boundary. But before any of that exists in your facility, the *interaction* — the prompt that contains a raw function code 05 write, the response that carries a controller config — is where the content lives today. Somebody has to look at that layer.

## What we ship — and what we won't claim

Being precise, because this audience audits claims for a living:

**Air-gapped deployment is table stakes you should demand — from us and from others.** Several AI-security vendors now offer it: Check Point's AI runtime inspection runs fully air-gapped, AccuKnox documents air-gapped prompt-firewall deployments, and you should hold all of us to it. An OT security product that phones home is disqualified on architecture, not marketing. Ours runs entirely inside your perimeter — no telemetry by default, self-hosted endpoints, offline detection — but we're not the only ones who can say that, and we won't pretend otherwise.

**What we have not found anyone else shipping: detection that knows industrial protocol grammar when it appears inside an AI interaction.** Our detection set includes OT/ICS protocol patterns — Modbus function codes, S7comm, DNP3, OPC UA, BACnet, EtherCAT, Profinet — that fire when a write command or control value appears in a prompt, a response, a retrieved document, or an agent skill, alongside the secrets, PII, and prompt-injection families. The AI-guardrails field as we can survey it — the gateway and firewall vendors, the acquired startups inside the endpoint-security incumbents — ships categories like injection, jailbreak, PII, and tool poisoning. We have not found an ICS category in any of them. If you know of one, we genuinely want to hear about it: that's an invitation, not a taunt. Our whole publication history is corrections in public.

**The detection is deterministic — and in an OT shop, that's not a style preference.** Every pattern is a named, inspectable regular expression. No model in the decision path, no opaque classifier deciding what your engineers can type, full audit trail on every block. When a water utility's procurement asks "what exactly does this thing block and how do we verify it," the answer is a rule list, not a model card.

**And it's not only a gateway product.** The free browser extension runs the same detection on the engineer's individual AI usage — the 95% of interactions that never cross an enterprise gateway. For OT organizations, that's often the realistic first step: your control engineers are pasting into chat tools *today*, and a zero-cost, zero-telemetry extension that flags the moment a prompt contains a live register write is the cheapest boundary you'll ever instrument.

## Where we're going

The OT vertical is not a side note for us — it's the first dedicated detection pack on our roadmap: expanding the industrial protocol grammar beyond the current patterns, mapping detections to the consequence classes that the ATTP draft and IEC 62443 already define, and building the compliance-mapping receipts (NIST SP 800-82, NIS2, NERC CIP) that let an OT security team show their auditor exactly which AI interactions would have been flagged, when, and why.

The tenth ICS cyberweapon in history was probably drafted with an LLM's help, in a few hundred lines, by a group that is doing reconnaissance again right now. The eleventh will be easier to build than the tenth. The boundary where that happens — and the boundary where your own engineers' operational content lives — deserves the same instrumentation discipline your OT network already has.

Secure every AI interaction. Prove it.

---

*AegisGate is the AI interaction firewall: deterministic, auditable detection at the boundary between your organization and its AI tools — platform gateway, MCP server, and a free client-side extension. Detection categories include prompt injection, secrets, PII, compliance-relevant language, and OT/ICS protocol exposure. This analysis cites draft-sharif-attp-industrial-control-systems-03 as an individual Internet-Draft, a work in progress with no IETF standing, per the IETF's own citation rules.*

*— Josh Colvin, AegisGate Security*
