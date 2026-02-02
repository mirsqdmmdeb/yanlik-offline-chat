## 2026-02-02 - Route-based Code Splitting
**Learning:** The application was importing all page components synchronously in `App.tsx`, leading to a larger initial bundle size than necessary. This is a common pattern in small apps that grow over time.
**Action:** Always check `App.tsx` or the main router configuration for synchronous imports of route components and suggest `React.lazy` and `Suspense` to improve initial load performance.
