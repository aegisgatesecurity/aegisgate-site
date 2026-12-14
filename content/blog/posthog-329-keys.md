---
title: "PostHog's 329 Stolen AI Keys Were Sitting in the Last Place Anyone Was Watching"
date: 2026-12-14
draft: false
description: "The PostHog breach disclosed December 11 ended with an attacker harvesting 329 AI provider keys from AI traces and logs. The keys were pasted in plaintext by users doing exactly what users do. Here's the layer that would have stopped it — and the receipts."
tags: [security, ai-security, mcp, secrets]
---

# PostHog's 329 Stolen AI Keys Were Sitting in the Last Place Anyone Was Watching

On December 11, PostHog disclosed a breach that deserves more attention than it got, because it isn't a PostHog story. It's a preview of where every company with AI tooling is heading.

Here's what happened, in their own [disclosure](https://posthog.com/): on December 6 at 19:35 UTC, an attacker chained three bugs — one in PostHog's **MCP server** (the connector that lets AI assistants query PostHog), a SQL injection in a deprecated internal endpoint, and a validation flaw that raised account access. Then came the part that matters to every security team reading this:

> The attacker searched 14 days of query logs and **internal AI traces for secrets**, and found **329 third-party AI provider keys** customers had pasted in plain text — 250 Google, 26 OpenAI, 25 Anthropic, 13 Groq, 12 OpenRouter, 3 xAI — put there by customers who had pasted them into setup steps, SQL queries, or traced AI prompts.

Read that again. The attacker's final move wasn't exploiting the MCP bug. It was **grepping the AI layer for plaintext credentials** — because the AI layer is where people paste keys, and nobody was watching the paste.

## The uncomfortable pattern

Every AI adoption curve produces the same artifact: users debugging integrations by pasting their API key into whatever surface accepts text. A setup step. A SQL query against the docs. A traced prompt in an observability tool. Each paste feels harmless in the moment. Multiplied across every user and every session, the AI stack quietly becomes **a distributed, unindexed secrets vault with permissive read access** — indexed by exactly the tooling an attacker with a foothold will search first.

The PostHog attacker knew this because it's now common knowledge: the AI traces *are* where the keys live. The Zotero MCP malware we scanned last week had clipboard-harvesting and browser-file collection in its payload. The ARTEX-driven campaigns Microsoft documented hunt credentials at machine speed. The industry is building agentic workflows on top of infrastructure that treats pasted secrets as ordinary text.

The failure isn't user discipline. Users will always paste keys — that's not a training problem, it's a physics problem. **The failure is that the AI traffic layer had no gate.**

## The layer that catches the paste

This is precisely the scenario AegisGate's secrets detection family was built for: deterministic, request-side scanning of every AI interaction — the prompt, the setup step, the query — so a pasted credential is flagged and blocked *at the moment of paste*, before it ever reaches a trace log, a warehouse, or an attacker's grep.

![AegisGate detecting a pasted AI-provider key at the moment of paste — real capture, synthetic key](/img/blog/posthog-secrets-block.png)

That's a real capture of our browser-extension layer firing on exactly this failure mode: a user pasting an AI-provider key into an AI chat for setup help, and the detector catching it before the message leaves the machine — **category shown, sample masked, plaintext never rendered.** The key in that capture is synthetic (we don't paste real secrets for demos, ever), but the detection is the shipped, production behavior — the same 70+ pattern family with Luhn-validated card numbers, BIP39 seed phrases, and provider-format key detection that runs in our proxy, our MCP server, and the Lens extension.

The point is the timing, not the technology: **catch it at the boundary, and there is nothing in the traces to grep.** PostHog's attacker would have found a 14-day window of query logs containing zero plaintext provider keys, because every one of those 329 pastes would have been flagged at entry — the user warned before the message was sent, the plaintext never persisted.

## What this doesn't solve (the honest scope)

PostHog's entry chain — the MCP server bug, the SQL injection, the validation flaw — is theirs to fix, and they disclosed it cleanly. Our layer doesn't patch their code. And a determined insider with legitimate access to trace storage can still find whatever has already been stored: detection at the boundary prevents the *accumulation*, it doesn't retroactively clean the vault.

That's why defense here is layered: boundary detection (ours — never let the plaintext in), secrets hygiene on stored traces (scan and redact the stores, on a schedule), and the MCP runtime guard (our iocguard layer watches what MCP servers actually do once they're inside). PostHog's story needed all three; they had none of them at the paste layer.

## The takeaway for every team running AI tooling

If your product has AI traces, agent logs, or MCP tooling, run this exercise tonight: **search your own trace store for key-shaped strings.** Provider prefixes, token patterns, connection strings. Whatever count comes back — that's your PostHog number. The only question is whether an attacker gets to run the search first.

"Users shouldn't paste keys" isn't a control, it's a hope. The paste is physics; the detection layer is the engineering answer — at the proxy, at the MCP boundary, and at the browser, before the message is ever sent.

*PostHog's disclosure is their own work and worth reading in full — they handled it cleanly and the timeline detail is unusually honest. The 329-key count and incident timeline above are theirs; the boundary-detection analysis and capture are ours.*

*AegisGate Security: deterministic detection for AI interactions — proxy, MCP server, artifact scanner, and browser extension. [aegisgatesecurity.io](https://aegisgatesecurity.io)*
