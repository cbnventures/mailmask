# mailmask

## 1.3.5 - 2027-01-01

### UPDATED
- Nova and Docusaurus Preset Nova to 0.71.1.

## 1.3.4 - 2026-12-26

### UPDATED
- Nova and Docusaurus Preset Nova to 0.70.2.
- The documentation site now publishes unified Terms of Use (/terms/) and Privacy Policy (/privacy/) addendum pages, links to them from the footer and cookie banner, and redirects /website-privacy/ to /privacy/.

## 1.3.3 - 2026-12-25

### UPDATED
- Nova and Docusaurus Preset Nova to 0.70.1.

## 1.3.2 - 2026-12-22

### UPDATED
- The documentation site's cookie banner now links to a Website Privacy Addendum that explains what the site collects and which optional tags need consent.
- Nova and Docusaurus Preset Nova to 0.70.0. The documentation site now serves its fonts itself instead of loading them from Google, and checks run the test suite once with coverage.

## 1.3.1 - 2026-12-17

### UPDATED
- Nova and Docusaurus Preset Nova to 0.66.0, picking up CookieGate v2 embedded privacy policy pass-through support in the documentation preset.

## 1.3.0 - 2026-12-16

### UPDATED
- Action needed: move `CLOUDFLARE_API_TOKEN` into the `.env` next to each worker's `config.json`. The CLI now reads secrets such as `CLOUDFLARE_API_TOKEN` only from the `.env` next to the active `config.json`, and uses a shell variable only when that `.env` does not have the key. A token kept in a project folder `.env` or the shared root `.env` (for example `~/.config/mailmask/.env`) is no longer picked up for a worker, so move it into the worker folder's `.env`. When the CLI reads a key that the worker's `.env` lacks but the shared root `.env` still holds, it prints a one-line reminder for that key with both paths, never the value. Wrangler now runs in the worker folder (`deploy`, `npm run dev:worker`), so a `.env` or `.env.local` in the folder you run the command from can no longer change the Cloudflare API address, account or token Wrangler uses, and `npm run dev:worker` no longer binds the worker `.env` into the local Worker (`.dev.vars` still works). The CLI ignores `NODE_*` keys, such as `NODE_OPTIONS`, in a worker `.env` when loading it, and prints a one-line notice naming each one. The CLI and the repository scripts read a `.env` line the same way, including quoted values that contain `#` and trailing comments. The CLI now writes that `.env` and `config.json` atomically, readable only by their owner, creates worker folders readable only by their owner, and cleans up temporary files left by an interrupted write.
- The documentation site now shows a CookieGate cookie consent banner, so visitors can choose which analytics run.
- The documentation now runs every command through `npx mailmask`, so nothing needs to be installed first, and shows a global install as optional.
- Nova and Docusaurus Preset Nova to 0.65.0, refreshing the Docker health check conventions and test reporting.

### FIXED
- Deploy accepts Cloudflare account API tokens (created under Manage account > Account API tokens). Before, it reported them as invalid because it only checked user tokens.

### ADDED
- Deploy works without a custom domain. Leave `base_domain` out (or set it with `settings edit --base-domain ""`) and `deploy` publishes the Worker to its free `workers.dev` address, then prints that address. It skips the zone, Email Routing, destinations, custom domains and routing rules, and needs only the `Account > Workers Scripts > Edit` permission. A `CLOUDFLARE_ACCOUNT_ID` in the worker's `.env` (then the shell) picks the account; it must be a 32-character account ID the token can reach. Without it, the only reachable account is used, or the interactive menu asks when there are several. Phone alias numbers, including `phone provider connect`, point at the `workers.dev` address. Email aliases can still be created but stay inactive until a base domain is set: `alias add`, `alias list`, the menu and `deploy` show them without a domain and say why. Sending from aliases and email notifiers also need a base domain, and `deploy` warns when either is on. `settings show` prints `(none, workers.dev)` for an empty base domain. `deploy` looks up the account's `workers.dev` subdomain before uploading and stops with the dashboard link to register one when there is none, then prints `Worker URL:` after a successful deploy. After a base domain is removed, `deploy` names the custom domains still attached to the Worker so they can be cleaned up. Once a custom domain is set, the next deploy turns `workers_dev` off again, so the Worker answers only on its custom domains and its `workers.dev` address stops working. The permission check now heads its list with `Cloudflare API token needs these permissions:`, and `wrangler.toml` no longer has a `preview_urls` line. `npm run tail` follows a Worker without a base domain too, taking the account from `CLOUDFLARE_ACCOUNT_ID` in the worker's `.env` (then the shell) or the only account the token reaches.
- Worker folders let one machine manage several Mailmask Workers, each with its own `config.json` and `.env` under `~/.config/mailmask/<name>/`. The new `worker` commands list, create, rename, delete and migrate them, every resource and project command takes `-w, --worker <name>` or `-c, --config <path>` to pick one (put them right after `mailmask` or at the end), and the interactive menu adds Switch Worker Folder and Manage Worker Folders. `worker create` sets the new config's `worker_name` from the folder name, with `_` turned into `-`. `worker list` marks the folder commands use by default with `(current)`, and a command prints which worker folder it used when several exist. The "Run deploy to apply" hints now say `npx mailmask deploy` and add `--worker <name>` when the change was made in a worker folder. The first run seeds the `default` worker folder from the starter template, and `worker migrate` moves an older `config.json`, `.env`, `wrangler.toml` and `.wrangler/` from `~/.config/mailmask/` into a worker folder without overwriting anything, leaving them all in place when that folder already has a `config.json` or `.env`. Deleting a worker folder asks first and says its `.env` goes too, while the deployed Worker stays. The repository dev scripts (`npm run tail` and `npm run dev:worker`) find worker folders too, accept `--worker` and `--config`, and hand Wrangler the chosen worker's own token (and, for `npm run tail`, its account).
- New direct commands change an existing entry in one step: `alias edit`, `destination edit`, `phone edit`, `phone provider edit` and `notifier edit` take only the flags you want to change, and renaming a destination or phone provider updates everything that uses it. `settings show` prints the current settings and `settings edit` changes one or more of them.

## 1.2.3 - 2026-12-12

### UPDATED
- Direct dependencies `zod` (4.6.7) and `glob` (15.0.3) for security updates.
- Nova and Docusaurus preset to 0.62.1, refreshing GitHub publish workflow timeouts and documentation conventions.

## 1.2.2 - 2026-12-09

### UPDATED
- Nova 0.61.1, which points the support request form at the `SPONSOR_EXEMPT` file for heavy contributors and refreshes GitHub workflows, ignore rules, and repository conventions.

## 1.2.1 - 2026-11-27

### UPDATED
- The documentation site now loads Google Analytics, Microsoft Clarity and Meta Pixel directly instead of through Google Tag Manager and has its own fonts and colors, and the project uses Nova 0.54.0.

## 1.2.0 - 2026-11-21

### UPDATED
- The package's internal file layout now places compiled files in `build/cli/` and `build/worker/` instead of `build/src/`, and its test setup drops a `sequence` option that only repeated Vitest's default. The `mailmask` and `mm` commands are unchanged.
- Tests now report coverage through a `check:coverage` script, which fails when line, function, branch or statement coverage drops below the project minimum, and the README badges now include that coverage.
- Notification delivery now uses one adapter per service, with no change to notifier configuration or the requests each notifier sends.
- Nova 0.49.0, which keeps error stack traces on one line in non-interactive output such as CI logs, and type-checks the package without `skipLibCheck`.
- The package description now reads "Disposable email and phone aliases for your own domain, forwarded to your real inbox or phone".

### ADDED
- Phone aliases give every site or app its own Telnyx or Plivo number that forwards texts to your real phone, and texting a phone alias with "number: message" sends it on from that number, so replies never show your real one. They share the email aliases' expiry, sender rules (sender names like "ACME" included), and on and off switch, and the menu walks through adding a provider and buying a number, with a final confirmation before any purchase ("mm phone add --buy" needs "--yes"). Deploy ends with a reminder that sending relies on the caller number the provider reports, and, for Plivo, that destination countries are set in its console.
- Sending and replying from aliases, turned on with the "send_from_aliases" setting, delivers forwarded mail from a reply address for each sender, so pressing Reply sends your answer from the alias and the other side never sees your real address. Deploy onboards the base domain to Cloudflare Email Sending, adds its missing DNS records, waits up to a minute for them to resolve on public DNS and names any still pending, and reads the account's Workers plan through the "Account > Billing > Read" token permission, so it warns about Workers Paid only when the account is on Workers Free or the plan can't be read. It ends with a reminder that Reply All still exposes your real address.

## 1.1.1 - 2026-11-17

### FIXED
- Deploy accepts Cloudflare answers whose error list is null, such as the custom domains list, so a token with Account > Workers Scripts > Edit is no longer reported as missing it, and an answer mailmask can't read is shown as itself instead of as a missing permission.

## 1.1.0 - 2026-11-17

### UPDATED
- Refusals from an expired or filtered alias always bounce with their reason, and a disabled alias has no routing rule, so Cloudflare rejects its mail without a notification.
- Deploy keeps one Email Routing rule per enabled alias instead of pointing the zone's catch-all at the Worker, turns on Email Routing subaddressing when subaddressing is true, and turns off a catch-all that 1.0.0 pointed at the Worker.

### FIXED
- Deploy's token walkthrough and permission check now include Zone Settings, which Email Routing status and subaddressing need, name each missing permission group before anything changes, and match Cloudflare's current token and Email Routing setup screens.

### ADDED
- Custom domains for the base domain and its www host, attached on deploy so the service page has an address, with www redirecting to the base domain.
- Support for a subdomain base_domain such as mail.example.com, and for several Mailmask Workers sharing one zone.

### REMOVED
- The unknown_alias_action and default_destination settings, since Cloudflare now rejects mail to addresses that are not enabled aliases; configs that still have them load with a one-line notice.

## 1.0.0 - 2026-11-16

### UPDATED
- Changed generate and deploy to write wrangler.toml next to the config.json they use instead of the project root or current folder.
- Moved the config into the Worker bundle instead of Worker variables, which raises the alias limit from about 2,000 to tens of thousands.
- Changed Reverse Proxy for ntfy notifications from plain text with headers to the versioned Mailmask payload, so the proxy context's interpreter must be set to mailmask.
- Changed refusal notifications to send in the background after the routing decision instead of before it, and to log each notifier failure without secrets.
- Changed web requests outside the service page to answer with a JSON error instead of plain text.

### ADDED
- Discord, Telegram, Slack, Pushover, Gotify, Matrix, email, webhook, and Apprise notifiers alongside ntfy and Reverse Proxy for ntfy.
- A versioned Mailmask notification payload for webhook and Reverse Proxy for ntfy notifiers.
- A branded service page at the HTTP root with receiving-mail status, documentation, and GitHub links.

## 0.0.1 - 2026-10-24

### ADDED
- Initial release of Mailmask: self-hosted disposable email aliases on Cloudflare Workers with expiring aliases, sender rules, ntfy and Reverse Proxy for ntfy notifications, and an interactive CLI that deploys the Worker and configures Email Routing.
