# Architecture
## Phase One
`app/` exposes Next.js App Router screens. `features/scope.ts` carries the approved-brief route inventory; `features/registry.ts` assigns routes and scopes; `ui/` holds shared workspace views. The existing pilot uses `app/ui.tsx` for interactive fixtures. All UI exports are static and contain no secrets or real records.
## Staged boundaries
- `features/catalog`: destinations, suppliers, listings, inventory and media.
- `features/planning`: comparison, rules, itineraries and quotes.
- `features/booking`: quote versions, holds, confirmations and cancellations.
- `features/finance`: provider adapters, idempotent ledger, refunds, settlements and reconciliation.
- `features/identity`: session and authorization policies, customer access and supplier tenancy.
- `features/operations`: moderation, cases, escalations and immutable audit events.
- `server/`: API handlers call application services; repositories alone talk to Prisma/PostgreSQL; validation, jobs, integrations and platform configuration stay behind service interfaces. These server folders describe the planned structure; they are not deployed endpoints.
- Use a modular monolith first. Add Redis and queue workers only after a measured need. Instrument slow queries, checkout errors and supplier response times before choosing what to scale.
