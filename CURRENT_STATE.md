# Current state — static audit
Baseline [fbaf5b1b66ea7047c32b86df1f41e9e4818f66da](https://github.com/mathcodes/contentfordevelopers/commit/fbaf5b1b66ea7047c32b86df1f41e9e4818f66da). Complete tree inventory: 662 entries including directories; 45 build files, 282 src/assets files, 38 components, 18 pages, 11 data files, 11 public files. Selected source inspection, not exhaustive line review or runtime audit.

| Evidence | Finding | Action | Priority |
|---|---|---|---|
| package.json | React 18, CRA 5, Router 6, MUI 5, Tailwind 3, Redux, pnpm >=10, Node >=24 | frozen install/build; assess Next vs Vite | P0 |
| src/App.js | 19 route declarations including wildcard; CodeWars/HackerRank/notes placeholders | preserve paths and case, document placeholders | P0 |
| src/index.js | Redux provider, Sass and CSS | retain state contract; consolidate styling later | P1 |
| src/api/API.js | axios import only | new server boundary required | P1 |
| src/Converter.js | hardcoded developer filesystem path, fs require | isolate as CLI or remove after usage search | P1 |
| src/data/aiNews.js | cached JSON fetch, date sort, error reset | reuse feed contract; schema validation | P1 |
| src/pages/AINewsArticle.jsx | escaped text rendering, source links, client title | preserve rendering; validate URL protocols, server metadata | P1 |
| src/pages/OnlineTools.jsx; src/components/tools/YouTubeToText.jsx | existing transcript tool UI | reuse as deterministic utility; test clipboard errors | P1 |
| public/index.html | SPA shell and generic description | SSR/static route metadata and sitemap | P1 |
| .gitignore | only node_modules | ignore secrets, caches, generated files; scan history | P0 |
| build/ | tracked bundles and maps; main map 19.7 MB | confirm deployment dependency before removing; do not rewrite history | P1 |
| .github/workflows/codesee-arch-diagram.yml | pull_request_target, mutable third-party action tag, secret input, read-all | review action and pin SHA; minimize permissions; no untrusted checkout | P0 |
| tree inventory | no conventional test/spec files or test workflow found | establish baseline CI | P0 |
| LICENSE.md | MIT | review third-party content/media provenance separately | P0 |
| README.md | old repository links; clone-only installation instructions in inspected excerpt | verify links and document reproducible setup | P2 |
| V2_OUTLINE.md | script-first generator/library/calculator/sandbox/community/GitHub plan | preserve; integrate in staged roadmap | P1 |

Main protection reported disabled; propose required checks, no direct pushes after CI. No vercel.json found; actual hosting settings unknown. No backend verified. No CVE, secret, accessibility, browser, performance or license scan executed. No claim of exploitability. Reuse matrix: keep assets/MDX, route URLs, news JSON, presentation components after tests; adapt Redux and CSS incrementally; replace CRA build tooling and empty API boundary only after proof. Large media and duplicate public/build movie (~12 MB each) warrant optimization. Inventory is complete but file-by-file review remains open.
