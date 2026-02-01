## 2025-05-23 - React.memo and Callback Props
**Learning:** When using `React.memo` to optimize child components, it is crucial to ensure that function props passed from the parent are also stable (using `useCallback`). Otherwise, the child component will re-render anyway because the function reference changes on every parent render.
**Action:** Always check if props passed to a memoized component are stable. If they are functions, wrap them in `useCallback` in the parent component.
