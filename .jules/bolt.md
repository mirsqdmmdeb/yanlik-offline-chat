## 2025-02-19 - [Package Lock Pollution]
**Learning:** Running `npm install` without explicit need can pollute `package-lock.json` with massive changes (e.g., removing `dev: true`) in some environments, which bloats PRs and degrades hygiene.
**Action:** Always check `git diff package-lock.json` and revert it if dependencies weren't intentionally changed.
