## 2024-10-24 - [Route-based Code Splitting]
**Learning:** `src/App.tsx` contained static imports for all 15+ pages, causing a monolithic bundle. React's `lazy` + `Suspense` is the standard solution but required adding a `Loading` component to handle the suspense state.
**Action:** Always check `App.tsx` or router configuration for static imports on large React projects first. It's often the easiest and highest-impact win.
