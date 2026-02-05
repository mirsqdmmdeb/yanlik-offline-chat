## 2024-05-23 - Initial Bundle Size Optimization
**Learning:** The application was loading all route components synchronously in `App.tsx`, causing a large initial bundle size (over 1.5MB for the Chat chunk alone in the monolithic build, though effectively distributed now).
**Action:** Implemented route-based code splitting using `React.lazy` and `Suspense`. This ensures that page-specific code is only loaded when needed, significantly improving initial load performance.
