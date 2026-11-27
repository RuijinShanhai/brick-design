# Brick Design — component preview

Engineering: engineering-executor / 狸力00000013, BRICK-BOOTSTRAP-20261127-001, ENG-RELEASE-R2. This is a local engineering handoff, not independent acceptance or deployment. Product-repository admission uses the explicitly approved PQ-BRICK-ADAPT-01 and VERIFY-ADMISSION-R1 manual admission; the unchanged organization checker still reports foreign repository (exit 2). Initial candidate baseline: eb09892083b48a0ccefa3c663f3c2a6ba8e91e0e.

## Contract

Exact lock: Ant Design 6.7.2, React/DOM 19.3.1. Explicit wrappers only, no upstream source copy. Button/Input/Select preserve native props and refs; Select preserves generics. **Modal has no component Ref and does not inject modalRender or any div**; callers' modalRender remains native. BrickProvider fixes `prefixCls=brick` and `iconPrefixCls=brickicon`, including portals. Static Modal APIs are intentionally not exported. Package name/version remain provisional and private; no npm publication.

MIT notices: packages/brick-ui/LICENSE.antd and THIRD_PARTY_NOTICES.md. React/React DOM and all installed transitive notices remain in dependencies. `build:site` also generates THIRD_PARTY_NOTICES.txt and dependency-licenses.json from installed fixed-lock dependencies; do not distribute JS without its notices.

## Reproduce from this product repository / an independently admitted linked tree

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run build
npm run typecheck
npm test
npm run test:consumer
npm run build:site
```

`build` emits only the library. **`build:site` emits the actual browser site to `dist/site/`**, using the exact Vite version already fixed in the lock (8.4.0). Serve that directory at the domain root, not the repository root. Entry/health smoke path: `/` must return index.html and its exact `/assets/*` files; this is a static preview, no dedicated healthz/API. Target: https://brick.design.shanhai-swarm.com/ (not deployed by engineering). Refresh `/` and verify JS/CSS MIME types; no SPA nested routes or backend are claimed.

The page demonstrates real Button clicks, controlled Input, Select choice/allowClear, and Modal with Brick theme/prefix/icon/portals. It has no accounts, payments, fake business records or upstream UI copy. `tests/site.test.tsx` covers page interactions under jsdom, not visual layout; only the test's outer ConfigProvider disables CSS motion because jsdom cannot finish real CSS animations. The actual page keeps normal upstream motion. DOM tests compare native Modal structure and custom modalRender output, test type rejection of invented Modal Ref, and actually clear Select then select again.

Consumer sources live in `tests/consumer/`, not temporary artifacts. `test:consumer` creates a new task-local tar consumer under ignored `artifacts/consumer-<unique>/` on **every execution**, installs the real packed tar into separate node_modules with no source alias, and checks types/DOM. It resolves exact direct versions through `https://registry.npmjs.org/`, retaining peer checks and validating generated lock sources/integrities and direct versions. Network access to that registry is required on a cold cache: root `npm ci` alone does **not** promise complete metadata for a subsequent offline solve (CONSUMER-01). There is no offline-support claim and no force/legacy-peer-deps. Latest successful consumer path is recorded in `artifacts/consumer-latest.json`; install/typecheck/test logs and generated lock remain in that unique directory. No old artifacts are deleted, and no install scripts are run. Existing baseline artifacts in the original product root remain untouched.

Cold-cache reproduction (choose a new, nonexistent cache path within your admitted product tree):

```sh
npm --cache "$PWD/artifacts/npm-cache-cold-unique" run test:consumer
```

Run `npm run build` first; the script packs that built library. The cache override is process-local, not a config write. An empty consumer cache is supported via normal registry access; network denial is a real failure, not silently retried as offline or fixed by bypassing peers. Dependency versions in the root lock remain unchanged; transitive consumer resolution is recorded in its generated lock for review.

Optional actual browser test (no system installs):

```sh
node scripts/browser.mjs /absolute/path/to/playwright-core/index.mjs /absolute/path/to/chromium
```

This starts an ephemeral loopback-only static server, checks built-site interactions at 1280x900 and 390x844, page errors, horizontal overflow, and saves screenshots/results under artifacts/browser, then closes the server/browser. It requires an already working browser and libraries. This run attempted Chromium but the host lacks `libcups.so.2`; browser verification and visuals are **unverified**, not passed. No sudo/system installation was attempted.

## Handoff limits

Engineering self-tests are not independent tests, PR/review, CI or production approval. Local commit only; no push/remote PR, merge or host deployment. CI should deploy the fixed site archive/hash handed off with this run, after independent tests and its own environment/DNS/TLS/health/rollback checks. The browser library gap does not make jsdom a visual substitute. Vite client-only `use client` directives and the >500kB JS bundle produce disclosed build warnings, not hidden failures.
