# PROJECT_RULES.md

<!--
PROJECT_RULES.md records the repository's current, enforceable operating contract. Describe what
exists and how contributors work with it today. Product aspirations, future capabilities, and
unresolved product decisions belong in VISION.md.

Keep the top-level sections below in this order. If an enforceable repository rule does not fit a
canonical section, add a descriptive third-level heading under "Additional Project Rules" rather
than creating another second-level section. Do not hard-code tool, dependency, platform, or
release versions; point to the authoritative manifest or configuration instead.

Follow the "Vision and Project Rules" section of conventions/nova.md: describe the present only,
write no counts, do not restate rules owned by CLAUDE.md, AGENTS.md, or conventions/*.md, and
keep this guide comment under any section that has no content yet instead of writing filler.
-->

## Project Identity

### Name and Description

- **Project name:** Mailmask (`mailmask`)
- **Description:** Disposable email and phone aliases for your own domain, forwarded to your real inbox or phone.
- **Primary languages:** TypeScript
- **Frameworks / runtimes:** Cloudflare Workers (Wrangler), Cloudflare Email Routing and Email Sending, Telnyx and Plivo messaging APIs, Node.js CLI (Commander), and Docusaurus documentation

### Repository URL

- **URL:** https://github.com/cbnventures/mailmask

## Repository Structure

### Repository Layout

```text
mailmask/
├── .changelog/              — Pending Nova changelog fragments
├── .github/                 — Nova-generated workflows, issue templates, and funding file
├── apps/
│   └── docs/                — Docusaurus documentation site (`mailmask-docs`)
├── assets/                  — Repository assets
├── conventions/             — Nova-generated agent conventions
├── packages/
│   └── mailmask/            — Published CLI and Cloudflare Worker package (`mailmask`)
├── scripts/                 — Repository build, development, log streaming, and package verification helpers
├── tests/                   — Root tooling and package-script contracts
├── config.sample.json       — Committed sample of the user configuration
├── nova.config.json         — Nova project and workspace configuration
└── package.json             — Private monorepo coordinator (`mailmask-project`)
```

### Source Structure

Under `packages/mailmask/src/`:

- `cli/commands/` — One module per CLI command group: aliases, destinations, notifiers, phone aliases, phone providers, settings, config reading and writing, validation, `wrangler.toml` generation, and deploy.
- `cli/menu/` — The interactive configuration menu behind `mailmask` / `mm` with no arguments and `npm run manage`.
- `lib/` — Code shared by the CLI and the Worker: configuration and API schemas, regular expressions, constants, phone helpers, packaged-runtime path resolution, and the third-party adapters for Cloudflare, public DNS, Telnyx, and Plivo.
- `lib/notifiers/` — One adapter per notifier service plus the registry and shared HTTP delivery. The registry is the list of supported notifier services.
- `worker/` — The Cloudflare Worker: entry point (email and fetch), email and phone routers, handlers, reply-address relay, refusal notifications, and the Cloudflare Email Workers adapter.
- `worker/landing/` — The service page served at the base domain.
- `tests/` — Package unit tests.
- `types/` — Type declarations for source and tests.

Under `apps/docs/`, `blog/` holds project articles, `docs/` holds the overview plus the `getting-started/`, `features/`, and `reference/` sections, and `src/` holds the homepage (`pages/`), docs tests, and their types.

### Key Files

| File                                               | Purpose                                       | When to modify                                       |
|----------------------------------------------------|-----------------------------------------------|------------------------------------------------------|
| `packages/mailmask/src/worker/router.ts`           | Alias routing decisions                       | Changing how recipients and senders are evaluated    |
| `packages/mailmask/src/worker/handlers.ts`         | Message forwarding and rejection              | Changing what happens after a routing decision       |
| `packages/mailmask/src/worker/relay.ts`            | Sending and replying from aliases             | Changing reply addresses or rewritten headers        |
| `packages/mailmask/src/worker/phone-router.ts`     | Phone alias routing decisions                 | Changing how texts are forwarded or sent on          |
| `packages/mailmask/src/worker/phone-handlers.ts`   | Phone provider webhook handling               | Changing what happens after a phone decision         |
| `packages/mailmask/src/worker/cloudflare-email.ts` | Cloudflare Email Workers adapter              | Changing how the Worker sends mail or reads DMARC    |
| `packages/mailmask/src/lib/cloudflare.ts`          | Cloudflare API adapter                        | Changing Cloudflare calls deploy makes               |
| `packages/mailmask/src/lib/public-dns.ts`          | Public DNS over HTTPS adapter                 | Changing how Email Sending records are confirmed     |
| `packages/mailmask/src/lib/telnyx.ts`              | Telnyx API and webhook adapter                | Changing Telnyx calls or signature checks            |
| `packages/mailmask/src/lib/plivo.ts`               | Plivo API and webhook adapter                 | Changing Plivo calls or signature checks             |
| `packages/mailmask/src/lib/notifiers/`             | Notifier service adapters and registry        | Adding a notifier or changing validation or delivery |
| `packages/mailmask/src/lib/notification.ts`        | Notification payload builders                 | Changing refusal notification content                |
| `packages/mailmask/src/lib/schema.ts`              | Configuration and API validation schemas      | Changing the user configuration contract             |
| `packages/mailmask/src/cli/commands/config-io.ts`  | Reading and writing `config.json`             | Changing how configuration is loaded or saved        |
| `packages/mailmask/src/cli/commands/alias.ts`      | Alias creation and lifecycle                  | Changing address generation, expiry, or alias CRUD   |
| `packages/mailmask/src/cli/commands/deploy.ts`     | Cloudflare and phone provider deploy pipeline | Changing permissions, Email Routing, or deploy steps |
| `packages/mailmask/src/cli/index.ts`               | CLI entry point and `config.json` path lookup | Adding or changing CLI commands                      |
| `packages/mailmask/src/cli/menu/interactive.ts`    | Interactive configuration UI                  | Changing the guided menu flow                        |
| `config.sample.json`                               | Sample configuration shipped in the package   | Changing the user configuration contract             |
| `nova.config.json`                                 | Repository, workspace, and workflow metadata  | Changing Nova-managed project behavior               |

## Build and Tooling

### Prerequisites

| Tool     | Version source                                     | Purpose                                   |
|----------|----------------------------------------------------|-------------------------------------------|
| Node.js  | `engines` in `package.json`                        | Runtime, CLI, documentation, and build    |
| npm      | `packageManager` in `package.json`                 | Package manager                           |
| Wrangler | `dependencies` in `packages/mailmask/package.json` | Cloudflare Workers development and deploy |

### Commands

| Command                                  | What it does                                               |
|------------------------------------------|------------------------------------------------------------|
| `npm install`                            | Install every workspace dependency                         |
| `npm run dev`                            | Run the local Worker and the documentation dev server      |
| `npm run prod`                           | Serve the built documentation site                         |
| `npm run manage`                         | Launch the interactive configuration menu from source      |
| `npm run tail`                           | Stream and persist Cloudflare Worker logs                  |
| `npm run check`                          | Run root and workspace linting, type checks, and tests     |
| `npm run build`                          | Build the package and documentation site                   |
| `npm run deploy`                         | Deploy the Worker with the built CLI (`mailmask deploy`)   |
| `npm run clean`                          | Remove root and workspace build output                     |
| `npm run changelog`                      | Record or release Nova changelog entries                   |
| `npm run recipes`                        | Apply enabled Nova recipes across the repository           |
| `npm run i18n --workspace mailmask-docs` | Sync, check, and report documentation translation coverage |

### Environment Variables

| Variable               | Required | Sensitive | Purpose                                                                                                                                                                                   |
|------------------------|----------|-----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `NODE_ENV`             | No       | No        | Node.js mode, set by the Nova run scripts and in the Nova-generated `.env.sample`.                                                                                                        |
| `LOG_LEVEL`            | No       | No        | Nova CLI log level.                                                                                                                                                                       |
| `LOG_TIME`             | No       | No        | Whether Nova CLI logs include timestamps.                                                                                                                                                 |
| `CLOUDFLARE_API_TOKEN` | No       | Yes       | Cloudflare API token for deploy, declared for the root workspace in `nova.config.json`. Deploy falls back to the `.env` file in the Mailmask config directory, then prompts and saves it. |

Product configuration (aliases, destinations, notifiers, phone providers, and settings) lives in `config.json`, not in environment variables.

## Workspace Rules

### Workspace Inventory

| Workspace          | Path                 | Role    | Policy        | Responsibility                                |
|--------------------|----------------------|---------|---------------|-----------------------------------------------|
| `mailmask`         | `packages/mailmask/` | package | distributable | Published CLI and Cloudflare Worker           |
| `mailmask-project` | `./`                 | project | freezable     | Monorepo coordinator, scripts, and root tests |
| `mailmask-docs`    | `apps/docs/`         | docs    | freezable     | Documentation site                            |

### Versioning and Release Model

Workspaces are versioned in lock step with the `semver` strategy (`settings.lockStepVersioning` and `settings.versionStrategy` in `nova.config.json`). Only `mailmask` is published; its changelog comes first (`settings.changelog.workspaceOrder`).

### Manifest and Configuration Rules

- `config.sample.json` is the committed reference for the user configuration and is copied into the package build. Keep it in step with `lib/schema.ts`.
- The CLI looks for `config.json` in the working directory, the project root, and then the Mailmask config directory, and copies `config.sample.json` into the config directory when none exists.

### Naming Conventions

| Entity            | Convention           | Example                                    |
|-------------------|----------------------|--------------------------------------------|
| Config keys       | snake_case           | `base_domain`, `worker_name`, `expires_at` |
| Alias addresses   | lowercase local part | `velvet-harbor-42`, `trial.signup`         |
| Destination names | lowercase kebab-case | `personal`, `work-inbox`                   |
| CLI commands      | noun + verb          | `mm alias add`, `mm destination list`      |

### Do / Don't

**Do:**
- Keep Worker code (`src/worker/`) and CLI code (`src/cli/`) separated. They run on different runtimes.
- Keep third-party API code (URLs, auth, request and response shapes, webhook payloads) inside the adapter modules listed in Key Files. Every notifier service owns its validation and request in one file under `lib/notifiers/`; `lib/notification.ts` only builds payloads and preserves public compatibility entry points. Routing, handlers, and CLI commands only call Mailmask-owned interfaces.
- Keep routing decisions in `router.ts` and `phone-router.ts` pure (no I/O) so they stay fully unit-testable.
- Keep refusals (disabled, expired, or sender-refused mail and texts for a known alias) separate from unknown recipients. Only refusals notify.

## Architecture and Data

### Architecture

```text
Inbound mail -> Email Routing rule per enabled alias -> Worker email()
  |
  v
Validate config -> resolveRoute (domain, reply address, subaddress, alias, expiry, sender rules)
  |
  +-> forward  -> send_email from the reply address (send_from_aliases on), else message.forward(destination, X-Mailmask-* headers)
  +-> send     -> DMARC check -> send_email from the alias to the reply address's sender
  +-> reject   -> message.setReject(reason)   (+ optional notification for known aliases)

Provider text webhook -> POST /phone/<provider>/messages -> Worker fetch()
  |
  v
Verify signature -> resolvePhoneRoute (provider, number, enabled, expiry, destination phone, sender rules)
  |
  +-> forward  -> provider text from the alias to the destination phone ("sender: text")
  +-> send     -> provider text from the alias to the number the destination phone named
  +-> help     -> provider text to the destination phone showing the "number: message" form
  +-> reject   -> dropped                     (+ optional notification for known numbers)

CLI (Node.js)
  |
  v
Interactive Menu / Direct Commands -> Config Read/Write -> Validate -> Plan routing rules
  -> Register destinations -> Generate wrangler.toml -> wrangler deploy -> Custom domains
  -> Subaddressing -> Routing rules -> Email Sending (send_from_aliases on)
  -> Point phone alias numbers at the Worker
```

### Data Flow and Ownership

1. **Configure** — Aliases, destinations, notifiers, phone providers, phone aliases, and settings live in one `config.json` managed by the CLI. Deploy generates `wrangler.toml` next to it and bundles the configuration into the Worker, so an alias change is a CLI change followed by a deploy.
2. **Receive** — Email Routing hands each enabled alias's mail, `+tag` and reply addresses included, to the Worker. Cloudflare rejects mail to every other address before it reaches the Worker. Deploy points each phone alias number's messaging webhook at the Worker on the base domain, and providers post texts to `/phone/<provider>/messages`.
3. **Validate** — The Worker checks the bundled config once when it starts and rejects mail if it is invalid.
4. **Resolve** — `resolveRoute` checks the domain, strips `+tags`, finds the alias, and applies enabled, expiry, block, and allow rules. `resolvePhoneRoute` does the same for phone aliases.
5. **Act** — The handler forwards to the destination, sends the user's own mail or text on from the alias, or refuses it, and notifies on refusals of known aliases and numbers. Mail and texts are handled in memory and never persisted.

### Error Strategy

| Layer             | Strategy                                                                                                                                                                 |
|-------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Worker entry      | Invalid or unparsable config rejects the message with a temporary error instead of silently accepting it.                                                                |
| Router            | Pure function; always returns a decision, never throws.                                                                                                                  |
| Notifications     | Best effort. Network failures are swallowed and never affect mail or text handling.                                                                                      |
| CLI               | Try/catch at command level. Non-zero exit code on failure.                                                                                                               |
| Config validation | Schema validation plus referential checks: duplicate names, addresses, and numbers; missing destinations and phone providers; phone aliases without a destination phone. |

## Project Guardrails

### Security, Privacy, and Secrets

- Don't store, log, or echo message or text bodies. The Worker only forwards, sends on, or refuses.
- The Worker refuses any phone provider webhook whose signature does not verify.
- Don't commit `config.json` or `wrangler.toml`. Both are gitignored through `ignoreFiles` in `nova.config.json`. Only `config.sample.json` is committed.

### Platform and Domain Rules

- Don't enable Email Routing or change its DNS automatically. Deploy stops and points the user to the dashboard instead. The one DNS change deploy makes is adding the Email Sending records Cloudflare expects when `send_from_aliases` is on, and only the ones that are missing.

### Compatibility

<!-- Identify supported environments and compatibility contracts by referencing their authoritative declarations rather than copying mutable versions. -->

## Testing and Verification

### Test Strategy

- `packages/mailmask/src/tests/` covers the CLI, `lib/`, and the Worker with Vitest; coverage is held to `settings.coverage.minimum` in `nova.config.json`.
- `tests/` at the root covers repository tooling and package-script contracts; `scripts/lib/` keeps its tests next to each helper.
- `apps/docs/src/tests/` covers the documentation site.
- The package build runs `scripts/verify-package.mjs`, which checks the npm file boundary and runs the compiled CLI from a clean consumer directory.

### Required Verification

<!-- List the checks required for documentation, implementation, packaging, and release changes. Reference commands defined under Build and Tooling. -->

## Documentation and Ownership

### Documentation Structure

The documentation site is the `mailmask-docs` workspace in `apps/docs/`, built with Docusaurus and `@cbnventures/docusaurus-preset-nova`. `docs/getting-started/` owns setup, configuration, phone provider, and deployment guides; `docs/features/` owns one page per user-facing feature; `docs/reference/` owns architecture, CLI, local development, log streaming, terminology, and troubleshooting; `blog/` holds project articles.

### Ownership and Maintenance

- Nova-generated (regenerate with Nova, never edit by hand): `README.md` and `packages/mailmask/README.md` (`nova generate must-haves read-me`), `.env.sample` (`nova generate must-haves dotenv`), `.github/workflows/` (`nova generate github workflows`, from `workflows` in `nova.config.json`), `.github/ISSUE_TEMPLATE/` (`nova generate github issue-template`, from `github.issueTemplate` in `nova.config.json`), `.github/FUNDING.yml` (`nova generate github funding`), `.gitignore` (`nova generate must-haves ignore-files`, from `ignoreFiles` in `nova.config.json`), `conventions/` (`nova generate must-haves agent-conventions`), and the changelogs (`npm run changelog` from `.changelog/` fragments).
- Generated by the CLI at deploy time: `wrangler.toml` and the Worker's bundled configuration.
- Edited directly: package and docs source, `scripts/`, `tests/`, `config.sample.json`, `VISION.md`, and this file.

## Publishing and Deployment

### Release Process

<!-- Describe only the release steps unique to this repository, without embedding a release number or a mutable tool version. The general release flow lives in conventions/nova.md; commit, tag, push, publish, and deployment remain user decisions. -->

### CI/CD Workflows

| Workflow file                                                         | Trigger                                           | What it does                                                                                          |
|-----------------------------------------------------------------------|---------------------------------------------------|-------------------------------------------------------------------------------------------------------|
| `.github/workflows/nova-check-sponsor-gated-issues-sponsor-check.yml` | Issue opened or closed, comment created or edited | Apply the GitHub Sponsors-based support policy                                                        |
| `.github/workflows/nova-lock-inactive-issues-lock-inactive.yml`       | Weekly schedule or manual (dry run by default)    | Lock inactive issues and pull requests                                                                |
| `.github/workflows/nova-publish-project.yml`                          | `v*` tag push or manual (dry run by default)      | Check and build, then publish the package to npm and GitHub Packages and the docs to Cloudflare Pages |

### Environments

| Environment        | URL / Identifier                                   | Purpose                                          |
|--------------------|----------------------------------------------------|--------------------------------------------------|
| Cloudflare Workers | `settings.worker_name` on the user's `base_domain` | The user's own alias router, deployed by the CLI |
| npm                | https://www.npmjs.com/package/mailmask             | Published `mailmask` package                     |
| GitHub Packages    | `cbnventures/mailmask`                             | Mirror of the published package                  |
| Cloudflare Pages   | https://mailmask.cbnventures.io/                   | Public documentation site                        |

## Additional Project Rules

<!--
Place genuinely repository-specific enforceable rules here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one fits,
move future intentions to VISION.md, and leave historical context to git and the changelog.
-->
