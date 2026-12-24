# Content for Developers — V2 Outline

## Product vision
Help developers use AI more intelligently, not merely more frequently. Preserve the existing collaborative educational resources while adding a script-first automation platform. AI should generate or interpret where useful; deterministic code should execute predictable work.

## Current baseline
React 18, React Router 6, CRA 5, MUI 5, Tailwind 3, Redux Toolkit and MDX. Existing AI News uses public/ai-news/articles.json. Preserve existing routes and content. A backend and secure execution infrastructure are proposed, not verified as existing.

## 1. Task analyzer and script generator
Route: /tools/analyze and /tools/generate.
Inputs: task, language, sample input/output, frequency, constraints, semantic ambiguity.
First search approved templates; recommend shell, SQL, Python, JavaScript, PowerShell or C# where applicable. Invoke a server-side LLM only when template matching is insufficient and the user opts in. Return source, dependencies, usage, tests, assumptions and risk warnings. Never execute generated code automatically.
Acceptance: URL extraction, JSON deduplication and CSV conversion generate reproducible scripts with fixtures; template-only generation consumes zero inference tokens.

## 2. Reusable automation library
Route: /automations and /automations/:slug.
Search by task, language, tags, runtime and license. Each version includes source, README, examples, input schema, expected output, tests, checksum and provenance. Support download, copy, favorites and version history. Seed with JSON/CSV conversion, URL extraction, log filtering, image resizing and file hashing.
Acceptance: immutable versions, deterministic fixtures, search and downloadable source; no AI needed to retrieve or execute a known utility.

## 3. Token savings calculator
Route: /tools/token-calculator.
Client-side calculation: monthly AI cost = runs * (inputTokens * inputPrice + outputTokens * outputPrice) / 1,000,000. First-year script cost = buildHours * hourlyRate + 12 * monthlyOperatingCost. Break-even months = buildCost / (monthlyAICost - monthlyOperatingCost), only if denominator is positive. Compare hybrid workloads using fraction routed to AI. Label estimates and distinguish measured usage from assumptions. Include CSV export.
Acceptance: zero, negative and invalid input handling; unit tests for arithmetic; 10,000 runs at 5,000 input and 1,000 output tokens with $3/$15 rates yields $300/month.

## 4. Sandboxed execution
Route: /playground/:slug.
Phase one: browser-only approved JavaScript utilities in isolated workers with timeouts and bounded inputs; do not run arbitrary code in the main application origin. Phase two: isolated ephemeral remote jobs for Python and other languages using hardened microVM or equivalent isolation. Deny network by default; no host mounts, secrets or privileged containers; enforce CPU, memory, wall time, output and disk limits; destroy jobs after execution. Queue jobs, authenticate users, rate-limit and audit. Never treat ordinary Docker alone as a sufficient untrusted-code security boundary.
Acceptance: infinite loop, oversized output, filesystem escape, network access and secret access tests fail safely. Security review before public remote execution.

## 5. Community-contributed utilities
Route: /community and /community/submit.
Use GitHub pull requests initially. Require license, attribution, fixtures, README, dependency manifest and security review. CI runs lint, tests, dependency checks and secret scanning. Maintainers approve publication; support reporting, revocation and version history. Never automatically publish or execute submitted code.
Acceptance: submission through review to published immutable version; failed tests prevent publication.

## 6. GitHub integration
Route: /integrations/github.
Use a GitHub App with least-privilege repository permissions, server-side credentials and short-lived installation tokens. Users select repository and branch, preview generated diff, then explicitly approve creating a branch and pull request. Verify webhook signatures and handle delivery idempotently. Never auto-merge or request broad personal tokens.
Acceptance: authorized repo selection, diff preview, PR creation, revoked installation handling, no unauthorized writes.

## Architecture
Retain existing React frontend initially. Introduce TypeScript for new modules and a separate Node API; evaluate Vite migration independently. Proposed PostgreSQL for metadata, object storage for artifacts, queue and isolated runner service. Keep provider adapters interchangeable. Browser-only calculator and templates should not depend on backend availability.

Suggested layout:
- src/features/task-analyzer/
- src/features/script-generator/
- src/features/automation-library/
- src/features/token-calculator/
- src/features/playground/
- src/features/community/
- src/features/github/
- packages/automation-core/
- automations/
- services/api/
- services/runner/
- docs/

API contracts: GET /api/automations; GET /api/automations/:slug/versions/:version; POST /api/generate; POST /api/jobs; GET /api/jobs/:id; POST /api/submissions; POST /api/github/pull-requests. Authenticate mutations, validate schemas, enforce ownership and rate limits. Use idempotency keys for jobs and PR creation.

Data entities: User, Utility, UtilityVersion, Fixture, Submission, Review, ExecutionJob, UsageEvent, GitHubInstallation. Store minimal data; redact secrets and avoid retaining uploaded inputs by default.

## Delivery sequence
1. Calculator, rule-based analyzer, curated templates and library; unit tests and existing route regression tests.
2. Optional AI generation with token budgets, provider adapter, schema validation and explicit consent.
3. Community PR workflow and CI validation.
4. Browser execution for approved utilities.
5. GitHub App integration and authorization tests.
6. Remote sandbox after threat modeling, abuse tests and security review.

Use feature branches and PRs per milestone. Keep main deployable. Do not claim production readiness until tests, deployment and security gates pass.

## Monetization hypotheses
Free: educational content, calculator, curated downloads and local execution.
Pro ($9–19/month test range): private utility collections, generation credits, version history and limited hosted runs.
Teams ($49–149/month test range): shared libraries, approval workflows, audit logs and repository integrations.
Meter hosted execution separately with clear quotas. Do not charge for local script runs. Validate willingness to pay before committing to pricing.

## Success metrics
Template hit rate, successful fixture runs, repeat utility use, measured inference tokens avoided, generation cost per accepted script, paid conversion, execution failure rate and security incidents. Do not present estimated savings as measured savings.

## Editorial foundation: Stop wasting AI tokens
Use AI to solve novel or ambiguous problems, use AI to develop reusable solutions, and use conventional code to execute predictable tasks. Structured transformations, sorting, aggregation, hashing, resizing and scheduled API integrations generally belong in code. Semantic classification, ambiguous requirements and document interpretation can justify AI. Hybrid workflows isolate inference and validate outputs before deterministic execution.

Example: extract HTML anchor URLs with BeautifulSoup; deduplicate JSON by ID with a dictionary; aggregate sales with SQL; resize images with Pillow. For customer emails, use AI to extract intent, then verify item IDs, pricing and authorization using ERP APIs and business rules.

At illustrative rates of $3 per million input tokens and $15 per million output tokens, a 5,000-input/1,000-output task costs $0.03 per run or $3,600 annually at 10,000 monthly runs. Scripts have no inference fee but still have development, compute and maintenance costs. Compare total cost and equivalent correctness. A one-off task may be cheaper with AI; recurring predictable tasks are candidates for automation.

The rule of three: on the third substantially identical prompt, evaluate whether to build a reusable utility. This is a heuristic, not an empirical threshold.

Research leads (verify before publication): https://survey.stackoverflow.co/2025/ ; https://www.reddit.com/r/ExperiencedDevs/comments/1ngpnwq ; https://www.reddit.com/r/ExperiencedDevs/comments/1nqlm09/agentic_ai_vs_deterministic_workflows_with_llm/ ; https://www.reddit.com/r/ClaudeCode/comments/1qmrwap/what_i_learned_from_building_production_systems/ . Community anecdotes are not representative survey evidence.

## Status
This document is a proposed roadmap, not an implementation or security certification. Pricing, architecture and delivery sequence are recommendations requiring validation.
