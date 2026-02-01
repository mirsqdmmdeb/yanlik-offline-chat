# Bolt's Journal

## 2024-05-22 - Code Splitting Opportunity
**Learning:** The application loads all page components upfront in `App.tsx`, which increases the initial bundle size significantly.
**Action:** Implementing `React.lazy` and `Suspense` for route components will split the code into smaller chunks, improving initial load time.
