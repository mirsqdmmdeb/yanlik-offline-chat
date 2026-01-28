# Bolt's Journal

## 2024-05-23 - Package Lock Churn
**Learning:** Running `npm install` to fix linting environment can cause massive diffs in `package-lock.json` if the environment differs, masking real changes.
**Action:** Always check `git diff package-lock.json` before submitting. If no new dependencies were added, revert it.

## 2024-05-23 - Huge Chat Bundle
**Learning:** The `Chat` page bundle is ~1.5MB, likely due to heavy AI/math libraries (`gpt6Engine` etc).
**Action:** Future optimizations should focus on splitting the `Chat` component or lazy loading its internal heavy dependencies.
