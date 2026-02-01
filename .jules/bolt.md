## 2024-05-23 - [Prevent Object Recreation in Render]
**Learning:** Defining objects (like component maps for `react-markdown`) inline inside a component function creates a new reference on every render, defeating `memo` and causing unnecessary re-renders of children.
**Action:** Move static objects outside the component or use `useMemo` to keep references stable.
