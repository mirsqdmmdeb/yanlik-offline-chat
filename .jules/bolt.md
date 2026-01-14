## BOLT'S JOURNAL - CRITICAL LEARNINGS ONLY

## 2024-05-23 - Route-Based Code Splitting
**Learning:** The application was bundling all pages into a single large chunk (1.7MB), causing a bottleneck in initial load time. This is common in Vite apps where route splitting isn't configured by default.
**Action:** Implemented `React.lazy` and `Suspense` for top-level routes. This reduced the main bundle size to ~444kB (75% reduction), significantly improving initial load performance.
