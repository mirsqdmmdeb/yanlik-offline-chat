## 2024-05-23 - Package Lock Noise
**Learning:** Running `npm install` in this environment can cause massive diffs in `package-lock.json` (removing dev dependencies), creating noise in PRs.
**Action:** Always revert `package-lock.json` before submitting if no dependencies were explicitly added/removed, or use `npm ci` if available/appropriate (though strict install might fail here).
