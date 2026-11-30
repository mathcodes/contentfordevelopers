# Prioritized backlog
P0-01 Reproduce frozen install/build and route baseline; evidence logs and smoke tests.
P0-02 Harden CI and repository settings; actual tests required, pin actions, review pull_request_target, secret scan and branch protection.
P0-03 Content provenance and asset inventory; document rights, duplicate files and deployment dependencies.
P0-04 Validate market; 15 interviews, 5 design partners, compare Radar and script-first demand.
P1-05 Architecture ADR; compare Next/Vite/CRA, route parity and preview rollback.
P1-06 Tenant/auth schema; migrations, RLS and cross-tenant tests.
P1-07 Read-only GitHub App; signed webhooks, revocation and repo authorization.
P1-08 Lockfile parser and advisory matcher; fixture tests and idempotency.
P1-09 Radar dashboard/digest; evidence, freshness, opt-out and accessibility.
P2-10 Script-first calculator/library; arithmetic fixtures, no inference.
P2-11 Paid pilot and usage caps; cost measurement, cancellation and billing tests.
P2-12 Optional AI explanations; provenance, injection tests, budget and cache.
P3-13 Atlas discovery; curriculum pilot after Radar retention.
Dependencies: 01–04 before 05–07; 06–08 before 09; 04 and 09 before 11; 08 before 12. No production changes in Phase 0.
