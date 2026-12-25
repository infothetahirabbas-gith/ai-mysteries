# CMS and Backend

## Current state (honest)
Content lives in a structured layer: src/lib/site.ts (hubs, taxonomy),
src/lib/data/*.json (articles, investigations, glossary, timeline),
src/lib/static-pages.ts (core pages). The admin dashboard at /admin/ shows
real counts from that layer and is read only.

## Persistent CMS (pending credentials)
db/schema.sql covers users, roles, authors, articles, categories, tags,
investigations, claims, evidence, hypotheses, sources, research papers,
discoveries, timeline events, glossary, FAQs, media, subscriptions and audit
logs. To enable: provision PostgreSQL, set DATABASE_URL and AUTH_SECRET in
Vercel, apply db/schema.sql, then wire server actions with role checks
enforced server side (never client only).

## Workflow
Discovery -> draft -> evidence labelling -> fact check -> review -> schedule
-> publish -> status monitoring -> correction if evidence changes. Every
state change writes an audit log row once the database is connected.

## Roles
Admin (all), Editor (publish, taxonomy), Author (draft own), Reviewer
(fact check, evidence labels), Viewer (dashboard read). Permissions are
defined in the roles table and must be enforced on the server.

## AI integration
src/lib/ai-provider.ts is the provider abstraction: input validation
(max 4000 chars), pending state without AI_PROVIDER_API_KEY, and documented
hooks for rate limiting and usage logging. The Research Assistant and Paper
Explainer run honest local tools until a provider key exists. No response is
ever fabricated.

## Pending external configuration
DATABASE_URL, AUTH_SECRET, AI_PROVIDER_API_KEY, newsletter provider,
NEXT_PUBLIC_GA4_ID, GOOGLE_SITE_VERIFICATION, final brand and domain.
