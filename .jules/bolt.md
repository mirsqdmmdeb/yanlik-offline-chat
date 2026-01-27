## 2025-05-23 - Chat Performance Optimization
**Learning:** Chat message lists are a common performance bottleneck. Using `React.memo` on the message component is often insufficient if the parent passes unstable callbacks (handlers) or unstable derived data (lists).
**Action:** Always verify prop stability when memoizing. Use `useCallback` for handlers and `useMemo` for derived lists/objects passed to memoized components.
