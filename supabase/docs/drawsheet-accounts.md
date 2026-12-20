# DrawSheet account backend source

This product owns the `adigundrawsheet_private` namespace and the dedicated `adigundrawsheet-accounts` function in the existing Supabase project `fqcbfnktdvqojyezxeis`. Runtime source is bundled here; it does not import Admin, the public catalogue or another product.

The account contract reuses the established provider-managed email verification and independently scoped product membership/session protocol. The Edge transport accepts only the DrawSheet origin and bounded JSON tickets, without third-party browser cookies. Server-only secret names are `ADIGUNDRAWSHEET_ACCOUNT_SECRET` and `ADIGUNDRAWSHEET_ACCOUNT_RPC_PROOF`; their values must never enter source, browser assets, logs or artifacts.

The guest ledger creates one server-authoritative first-entry deadline of exactly 240000 ms. Reloads and concurrent claims reuse that deadline; signed member access takes precedence over expired guest access. Private tables deny direct client access and fixed RPCs require the product proof and applicable verified identity/session.

## Existing hosted service and additive upgrade

Root verified on 20 December that `adigundrawsheet-accounts` v5 is ACTIVE in fqcbfnktdvqojyezxeis and the original product membership/verified-session RPCs are installed. The earlier uninstalled-source text below describes the historical checkpoint, not current provider state. Never replay `DRAFT_adigundrawsheet_product_accounts.sql`.

The additive `DRAFT_20261220_ticket_identity.sql` resolves an existing active opaque product ticket to its verified provider UUID through a Worker-proof RPC. It does not expose tables, change authentication providers or reset tickets. It checks product membership, provider-session existence and verified-session expiry. Existing legacy tickets remain usable; revoked identities return no owner. The new Edge adapter requires this additive function before deployment. Registration now confirms account creation and requires a separate sign-in with a fresh code.

Root installed the reviewed additive SQL as migration `20261220105755 adigundrawsheet_active_ticket_owner`. Its source SHA-256 is `ac38f57a1f5011755f923a4585c6eb56ac9a30a462c4fedf5412918a52b4e33b`. Hosted postchecks confirmed proof-required RPC availability, direct anonymous table-read denial and no owner for a null proof. Do not replay the installed additive or baseline migration.

Actual isolated PostgreSQL passed active legacy ticket ownership, wrong proof, unknown ticket, expired verification, provider `not_after` expiry, provider revocation, direct-table denial and repeated-migration rejection. No provider changes were made by the agent. Native per-account data integration and real hosted two-account/mail acceptance remain open.

## Historical installation boundary

This source checkpoint does not install a schema, set secrets, deploy a function, send email, create users or activate the frontend. At the historical checkpoint, the baseline draft had no final shared-history version; current installation receipts above supersede that old status. Installation requires reviewed exact source hashes, namespace/version/secret-name collision checks, rollback-only SQL acceptance, product-scoped installation and actual provider-default gateway/browser acceptance. Never run blanket database push or repair shared migration history.

The request URL origin restriction must be tested against the actual hosted gateway. Loopback Deno tests reconstruct the public gateway URL; they establish HTTP/WebCrypto/Header conversion behavior, not hosted URL normalization or a live account service.

## Checks

`node --test tests/product-account-boundary.test.mjs tests/product-account-edge.test.mjs tests/product-account-provider.test.mjs` covers origin/provider isolation, tampering, fixed deadlines, replay, member priority, failure handling and the public build boundary. Provider responses and identities in these tests are explicit synthetic fixtures.

`deno test --allow-net=127.0.0.1 tests/product-account-deno-transport.test.ts` exercises actual local HTTP, CORS, encrypted ticket creation/replay and cross-product denial without real provider credentials. Neither check is a claim of live SQL, email delivery or registered-user acceptance.

The existing native diagram, local projects, landing, Studio, publisher and public assets remain unchanged. Backend, tests and these notes are excluded by the existing static publication allowlist.

## 20 December account and saving standard: native workspace candidate

The current account branch adopts HB's `account-and-saving-standard.md` v1 as a checked-in implementation requirement, without a remote runtime dependency. The prerequisite active-ticket resolver was installed centrally as migration `20261220105755_adigundrawsheet_active_ticket_owner` (SHA-256 `ac38f57a1f5011755f923a4585c6eb56ac9a30a462c4fedf5412918a52b4e33b`). Edge v6 is deployed; do not replay the baseline or this migration.

The native candidate requires server-confirmed stable identity before opening owner browser documents. Browser projects, Recent, libraries, scratchpad and recovery use owner namespaces. Unknown legacy bytes remain untouched and unavailable for automatic adoption. Logout conceals native surfaces synchronously, cancels stale work and clears active tickets before contacting the service. Remote revocation credentials exist only in memory for revocation requests. A separate non-credential denial marker blocks stale restoration; an outage is shown as unconfirmed rather than successful server revocation.

Manual project Save offers a named native `.adigundrawsheet.json` file independently from **Save in this browser**. Supported computer pickers require successful stream close; cancellation does not fall back or write another destination. Download fallback remains dirty and explains browser-controlled placement. Recovery is separate from explicit project saving. If recovery storage fails, unsaved work stays hidden in its original tab until the same owner is reverified; another account cannot resume it.

Acceptance remains pending while PR507 is held. Synthetic Node/HTTP and actual native-browser fixtures are not real hosted two-account or email acceptance. No cloud project/profile capability is claimed or activated by this native candidate. The original source, staging, Deno, CodeQL and browser gates remain required.
