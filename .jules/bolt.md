## 2025-05-15 - Route-based Code Splitting
**Learning:** Initial bundle size was ~1.7MB. Splitting routes reduced the landing page payload by ~73%.
**Action:** Always implement code splitting for top-level routes in `App.tsx` using `React.lazy` and `Suspense`.
