## 2024-05-22 - Auth & Overlay Blockers
**Learning:** `AuthContext` relies on `IndexedDB` existence, not just `localStorage` keys. Injection fails if the DB is empty. Also, `AgeGate` and `AIDisclaimer` modals (z-50) block interaction on Login if not suppressed via storage injection.
**Action:** For E2E tests, inject `yanlik_age_verified`/`yanlik_session_disclaimer` to clear modals, then use UI interaction to Log In (populating IndexedDB) rather than mocking DB state.
