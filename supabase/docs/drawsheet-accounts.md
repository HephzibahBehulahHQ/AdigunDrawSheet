# DrawSheet account backend source

This product owns the `adigundrawsheet_private` namespace and the dedicated `adigundrawsheet-accounts` function in the existing Supabase project `fqcbfnktdvqojyezxeis`. Runtime source is bundled here; it does not import Admin, the public catalogue or another product.

The account contract reuses the established provider-managed email verification and independently scoped product membership/session protocol. The Edge transport accepts only the DrawSheet origin and bounded JSON tickets, without third-party browser cookies. Server-only secret names are `ADIGUNDRAWSHEET_ACCOUNT_SECRET` and `ADIGUNDRAWSHEET_ACCOUNT_RPC_PROOF`; their values must never enter source, browser assets, logs or artifacts.

The guest ledger creates one server-authoritative first-entry deadline of exactly 240000 ms. Reloads and concurrent claims reuse that deadline; signed member access takes precedence over expired guest access. Private tables deny direct client access and fixed RPCs require the product proof and applicable verified identity/session.

## Installation boundary

This source checkpoint does not install a schema, set secrets, deploy a function, send email, create users or activate the frontend. The draft migration has no final shared-history version yet. Installation requires reviewed exact source hashes, namespace/version/secret-name collision checks, rollback-only SQL acceptance, product-scoped installation and actual provider-default gateway/browser acceptance. Never run blanket database push or repair shared migration history.

The request URL origin restriction must be tested against the actual hosted gateway. Loopback Deno tests reconstruct the public gateway URL; they establish HTTP/WebCrypto/Header conversion behavior, not hosted URL normalization or a live account service.

## Checks

`node --test tests/product-account-boundary.test.mjs tests/product-account-edge.test.mjs tests/product-account-provider.test.mjs` covers origin/provider isolation, tampering, fixed deadlines, replay, member priority, failure handling and the public build boundary. Provider responses and identities in these tests are explicit synthetic fixtures.

`deno test --allow-net=127.0.0.1 tests/product-account-deno-transport.test.ts` exercises actual local HTTP, CORS, encrypted ticket creation/replay and cross-product denial without real provider credentials. Neither check is a claim of live SQL, email delivery or registered-user acceptance.

The existing native diagram, local projects, landing, Studio, publisher and public assets remain unchanged. Backend, tests and these notes are excluded by the existing static publication allowlist.
