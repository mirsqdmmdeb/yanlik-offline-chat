## 2024-05-23 - [React.memo and Callback Stability]
**Learning:** When optimizing large lists (like chat history), `React.memo` on list items is useless if the parent component passes unstable callback functions. Always wrap handlers in `useCallback` when passing them to memoized children.
**Action:** Check callback stability in parent components before blindly applying `React.memo` to children.
