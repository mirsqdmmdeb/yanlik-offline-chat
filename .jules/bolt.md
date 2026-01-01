## 2024-05-23 - ReactMarkdown Performance Anti-pattern
**Learning:** Defining `components`, `remarkPlugins`, or `rehypePlugins` objects inline within the render function of `ReactMarkdown` defeats its internal memoization. This causes the entire markdown tree to re-parse and re-render on every parent render, which is catastrophic for streaming chat interfaces where the parent re-renders frequently.
**Action:** Always define these configuration objects as constants outside the component or wrap them in `useMemo` if they depend on props.
