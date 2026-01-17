## 2024-05-23 - Chat Performance Optimization

**Learning:** In React chat applications, the message list is a common performance bottleneck. If `ChatMessage` components are not memoized, typing in the input field (which updates the parent state) causes every single message in the history to re-render. Even with `React.memo` on the message component, re-renders will still occur if the parent passes new function references (handlers) or new object references on every render.

**Action:**
1.  Wrap `ChatMessage` in `React.memo`.
2.  Ensure all props passed to `ChatMessage` are stable.
    -   Use `useCallback` for event handlers (`onCopy`, `onLike`, etc.) in the parent component.
    -   Ensure complex objects (like `message`) are stable references or use `useMemo`.
    -   Primitives (booleans, strings, numbers) are fine as long as their values don't change unnecessarily.
3.  Pay attention to "derived state" in render (like `isFavorite(message)`) - if the function is stable and returns a primitive, it's safe.
