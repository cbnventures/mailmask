# VISION.md

<!--
VISION.md records the durable product intent behind the repository. Describe why the project
exists, what it should become, and the boundaries that should continue to guide it. Current
repository mechanics, commands, and implementation rules belong in PROJECT_RULES.md.

Keep the top-level sections below in this order. If important vision material does not fit any
canonical section, add a descriptive third-level heading under "Additional Vision Notes" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to their authoritative manifests or configuration when relevant.

Follow the "Vision and Project Rules" section of conventions/nova.md: write no counts, leave
history and shipped roadmap items to git and the changelog, and keep this guide comment under any
section that has no content yet instead of writing filler.
-->

## Purpose

### Origin

Mailmask was built by CBN Ventures as a sibling to Branded Short Links and Reverse Proxy for ntfy: a small, self-hosted Cloudflare Worker with an interactive CLI, for people who want disposable addresses on their own domain without trusting a third-party alias provider.

### Problem Statement

Every sign-up form, store checkout, and free trial asks for an email address, and once an address is handed out it can be sold, leaked in a breach, or flooded with marketing that never stops. Hosted alias services solve this, but they sit in the middle of your mail, charge per alias or per month, and can disappear or change terms. People who already own a domain on Cloudflare have everything needed to run their own aliases, but stitching together Email Routing rules by hand does not scale past a handful of addresses and offers no expiry, sender filtering, or easy kill switch. Phone numbers have the same problem: a number typed into a delivery app or loyalty program ends up on spam lists and in breaches, and a real number is much harder to change than an address.

### Target Audience

- **Privacy-minded domain owners** — People with a domain on Cloudflare who want a unique, throwaway address for every site and service they sign up for.
- **Developers and testers** — People who need short-lived inboxes for sign-up flows, trials, and QA without creating real mailboxes.
- **Guided-setup users** — Users who want to install a package, run an interactive CLI, and deploy, without editing Email Routing rules or Worker config by hand.

### Value Proposition

Mailmask turns any Cloudflare-managed domain into a private alias service. Every alias forwards to a real inbox or phone you control, can expire on its own, can accept mail only from the senders you expect, and can be switched off in seconds. The Worker runs on your own Cloudflare account, mail and texts are never stored, and all configuration is managed through an interactive CLI.

## Product Direction

### Principles

<!-- List the durable product beliefs and trade-offs that should guide future decisions. -->

### Scope

<!-- Define the capabilities and responsibilities that belong to this project. Describe durable boundaries rather than a release-specific checklist. -->

### Explicit Non-Goals

- **Calls** — Phone aliases carry texts only; calls are not part of the product.
- **Crossing channels** — Email stays email and texts stay texts; Mailmask does not turn one into the other.

## Product Design

### Core Capabilities

- **Email aliases** — Aliases receive mail and forward it to verified destination inboxes. With sending turned on, replies and new messages go out from the alias through per-sender reply addresses and Cloudflare Email Sending, so the other side only sees the alias.
- **Phone aliases** — Phone aliases bring the same model to text messages through the user's own Telnyx or Plivo account: texts to a phone alias are forwarded to the user's real phone, and the user texts back through the phone alias.

### User Experience

<!-- Describe the intended user journey, important interaction expectations, and the experience the project should create. -->

### Domain Model

<!-- Define the durable entities, relationships, states, or concepts that shape the product. Use a diagram or table when it improves clarity. -->

## Positioning

### Alternatives

<!-- Identify realistic alternatives, including doing nothing or using a manual workflow. State what each alternative does well. -->

### Differentiators

| This project                                              | Alternatives                                                             |
|-----------------------------------------------------------|--------------------------------------------------------------------------|
| Runs on your own Cloudflare account and domain            | Hosted alias services sit in the middle of all your mail                 |
| Mail is forwarded in memory and never stored              | Hosted services and self-hosted mail servers keep message copies         |
| Per-alias expiry, allow lists, and block lists            | Plain Email Routing rules only map one address to one destination        |
| Deploy keeps one routing rule per enabled alias for you   | Hand-made routing rules for every address do not scale                   |
| Interactive CLI generates and deploys everything          | Manual dashboard clicks for every alias change                           |
| Two-way phone aliases on your own Telnyx or Plivo account | Masked-number services rent the numbers and handle every text themselves |

## Risks and Future

### Risks

- Cloudflare Email Routing only forwards to verified destination addresses, so every destination needs a one-time verification click.
- Alias changes take effect on the next deploy because configuration ships with the Worker.
- Sending and replying from aliases to outside recipients needs Cloudflare Email Sending, which requires the Workers Paid plan and an onboarded base domain and comes with monthly and daily sending quotas.
- Phone aliases cost money at the provider: each number has a monthly fee, and every forwarded or sent text is billed.
- In the United States, texting from local numbers usually needs a 10DLC campaign, and toll-free numbers need verification, both handled in the provider's dashboard.
- A released number goes back to the provider, which can give it to someone else along with any texts still sent to it.
- Provider webhooks reach the Worker through its custom domain on the base domain, so texts stop if that custom domain is missing.
- Plivo's webhook signature covers a nonce but no timestamp, so the Worker cannot reject a replayed Plivo webhook by age.
- Texts are sent on from a phone alias when the provider reports the destination phone as the caller, and carrier caller ID can be spoofed, so someone faking that number could text from the phone alias.

### Open Questions

<!-- Record unresolved product decisions. Remove an entry after its answer is incorporated into the appropriate canonical section. -->

### Roadmap

<!-- Describe the sequence of outcomes the project should pursue without hard-coding release numbers or dates. Remove an outcome once it ships and describe it in the canonical section that now owns it. -->

### Success Criteria

<!-- Describe the observable outcomes that would indicate the project is succeeding or failing. -->

## Marketing Copy

### Tagline

Disposable email and phone aliases on your own domain, forwarded to your real inbox or phone.

### Elevator Pitch

Mailmask gives every site you sign up for its own address on your domain, and its own phone number if you want one. Mail to an alias is forwarded to your real inbox by a Cloudflare Worker that you own, texts to a phone alias reach your real phone through your Telnyx or Plivo account, and nothing is ever stored. Set an alias to expire after a free trial, only accept mail from the store you bought from, or switch it off the moment it starts getting spam. Everything is managed through an interactive CLI that also deploys the Worker and sets up Email Routing for you.

### Key Features

- **Aliases on demand** — Generate memorable (`velvet-harbor-42`) or random (`k7mq2xv9pa`) addresses, or pick your own.
- **Expiring aliases** — Give an alias a lifetime like `30m`, `7d`, or a date, and it stops accepting mail on its own.
- **Sender rules** — Allow only specific senders or domains per alias, and block the ones that abuse it.
- **One-switch shutdown** — Disable an alias without deleting it, so the address stays reserved.
- **Subaddressing** — `alias+anything@` reaches the same alias.
- **Refusal notifications** — Get notified through ntfy, Discord, Slack, email, or another supported notifier service when a disabled, expired, or filtered alias refuses mail.
- **Automatic Email Routing setup** — Deploy registers destination addresses and keeps one routing rule per enabled alias that sends its mail to the Worker.
- **Send and reply from aliases** — Press Reply on forwarded mail, or write to a reply address, and the message goes out from the alias.
- **Phone aliases** — Give a site its own Telnyx or Plivo number, get its texts on your real phone, and text back through the same number.

### Voice

<!-- Record words, phrases, claims, or tones that product and documentation copy should use or avoid. -->

## Glossary

| Term              | Definition                                                                                                                                            |
|-------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|
| Alias             | An address on the base domain (e.g. `velvet-harbor-42@example.com`) that forwards to one destination.                                                 |
| Destination       | A real inbox that aliases forward to. Each destination must be verified in Cloudflare Email Routing before mail can reach it.                         |
| Base domain       | The zone's apex domain (not a subdomain) that every alias lives on and that serves the Worker.                                                        |
| Routing rule      | The Email Routing rule deploy keeps for each enabled alias, sending that alias's mail to the Worker. Cloudflare rejects mail to any other address.    |
| Refusal           | Mail that a known alias turns away because it is disabled, expired, or the sender does not match its rules.                                           |
| Subaddressing     | Treating `alias+tag@domain` as `alias@domain`.                                                                                                        |
| Sender rule       | An entry in an alias's allow or block list: a full address (`news@shop.com`) or a domain wildcard (`*@shop.com`).                                     |
| Reply address     | An address such as `shop+news=shop.com@example.com` that stands for one sender of one alias; mail sent to it goes out from the alias to that sender.  |
| Notifier          | A configured notification service that receives a message when a known alias or phone alias refuses mail or a text.                                   |
| Phone alias       | A number on the user's Telnyx or Plivo account that forwards its texts to a destination's phone and sends that phone's texts on under its own number. |
| Phone provider    | The Telnyx or Plivo account that rents phone alias numbers and sends their texts.                                                                     |
| Destination phone | The real phone number stored on a destination; phone aliases forward texts to it, and texts from it go out through the phone alias.                   |
| Sender name       | A name such as `ACME` that some senders text from instead of a number; phone sender rules can allow or block it.                                      |
| Webhook signature | The proof Telnyx or Plivo attaches to each webhook; the Worker refuses any request whose signature does not check out.                                |

## Additional Vision Notes

<!--
Place genuinely project-specific vision material here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one
fits, and do not use this section as a duplicate backlog or implementation log.
-->
