# Bolt's Journal

## 2024-05-23 - Verification Overlay Hell
**Learning:** When verifying UI flows with Playwright, simply clicking elements often fails due to sticky footers (Cookie Consent) or overlays (disclaimers). Using `force=True` isn't always enough if the element is covered.
**Action:**
1. Reverse engineer the storage keys (Session vs Local) to bypass modals entirely.
2. Aggressively remove fixed positioning elements (`div.fixed.bottom-0`) via `page.evaluate` before interacting with forms.
