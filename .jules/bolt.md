## 2024-05-23 - Chat Component Re-renders
**Learning:** `Chat.tsx` manages both input state (which updates frequently) and the message list. Without `React.memo` on `ChatMessage`, typing in the input box causes every message in the history to re-render, creating a O(N) performance penalty on every keystroke.
**Action:** When working on Chat interfaces, always ensure list items are memoized and receive stable props (callbacks wrapped in `useCallback`), or move input state to a separate component to isolate re-renders.
