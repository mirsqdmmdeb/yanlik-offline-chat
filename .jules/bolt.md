## 2024-05-22 - React List Performance
**Learning:** `ChatMessage` components were re-rendering on every keystroke because of unstable event handlers passed from the parent `Chat` component, causing typing lag.
**Action:** When optimizing lists, always ensure handlers passed to memoized children are wrapped in `useCallback` to maintain referential stability.
