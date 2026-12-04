# Apply the AI Bingo update

This update is based on supervity-ai/christmas commit fbf51fce1d826ea438da452c184fdd60b37f89d5. It contains only changed or new files, not a complete repository.

## Files to copy into the existing repository

- `assets/js/app.js` — replace the existing file.
- `scenes/tree/scene.js` — replace the existing file.
- `scenes/tree/bingo.html` — new file.
- `scenes/tree/bingo.css` — new file.
- `scenes/tree/bingo.js` — new file.
- `scripts/check.mjs` — replace the existing check script.
- `README.md` — replace the existing documentation (optional, but recommended).

Preserve exactly those paths. Do not replace or delete the repository's other files. Commit and push. `APPLY-UPDATE.md` is a guide and does not need to be uploaded.

Run `node scripts/check.mjs` from the repository root if Node.js is installed. The game itself and scene transition should also be tested in a browser; see README.md for local preview instructions.

## Webflow

The current Webflow embed is pinned to the old commit SHA. After pushing, copy the full SHA of the new commit from GitHub. In the existing Webflow Code Embed, replace only the old SHA with the new one in the script URL, then save and publish. The snippet is:

```html
<div id="sw-embed"><p>Loading Santa's World…</p></div>
<script src="https://cdn.jsdelivr.net/gh/supervity-ai/christmas@NEW-COMMIT-SHA/assets/js/app.js"></script>
```

Replace `NEW-COMMIT-SHA` with the actual new SHA. The pinned URL otherwise continues to serve the old version. Do not paste the contents of the JS or CSS files into Webflow.

## What's changed

- The Christmas Bingo gift opens the supplied-style frosted-glass modal with a candy-cane border, 25 interactive squares, line celebration, share and download. It works from both the single gift card and the all-gifts list. Scene sound effects stay muted as requested previously.
- The future screen no longer reveals the tree while loading after Special Delivery. The tree is preserved, and the future back arrow returns to it.
