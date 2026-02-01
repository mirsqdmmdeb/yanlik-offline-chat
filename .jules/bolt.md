## 2025-02-18 - [Huge Initial Bundle Due to Static Imports]
**Learning:** The application was importing all 15+ page components synchronously in `App.tsx`. This caused the `index` chunk to include the code for every single page (including the heavy `Chat` component), resulting in a massive initial download even for users just visiting the landing page.
**Action:** Always verify `App.tsx` or the main router file in React projects. If it uses static imports for routes, implement `React.lazy` and `Suspense` immediately. This is often the highest ROI performance win in SPAs.
