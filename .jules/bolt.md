## 2025-02-19 - [React Code Splitting]
**Learning:** Eagerly loading all route components in a Single Page Application (SPA) significantly increases the initial bundle size, forcing the user to download code for pages they might not visit.
**Action:** Always implement route-based code splitting using `React.lazy` and `Suspense` for top-level page components to improve initial load performance.
