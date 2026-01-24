## 2025-02-14 - Bundle Size Optimization
**Learning:** The application was loading all pages statically, resulting in a large monolithic bundle. Code splitting with `React.lazy` and `Suspense` effectively split the code into manageable chunks, deferring the loading of heavy components like `Chat` and `Settings` until needed.
**Action:** Always check `App.tsx` or router configuration for static imports of page components and implement code splitting early to improve initial load performance.
