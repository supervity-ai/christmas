# Apply the full-screen Christmas experience with Home

This ZIP combines all recent changes, including the full-screen layout, Home button, direct Bingo opening, candy-cane Bingo card, and mobile touch fix. It is an UPDATE, not a replacement for the entire repository. It is based on commit `004fc92ebadeb81f1ef8541d72ff683b2363b241` of `supervity-ai/christmas`.

1. Extract this ZIP, keeping the folders as they are.
2. In your local clone of `supervity-ai/christmas`, merge the extracted `assets` and `scenes` folders and replace the existing files with the same names. Replace the root `README.md` too. Do not delete other files or folders. `APPLY-UPDATE.md` is instructions only and is optional.
3. Commit and push the updated files to your public GitHub repository. Confirm that the new commit appears on GitHub.
4. Send the new commit URL or SHA to receive the complete updated Webflow snippet.
5. In Webflow Designer, open the Christmas page and replace the existing campaign Code Embed with that snippet. For a cleaner page without a header or footer flash, remove or hide the header and footer instances on this page only; do not edit or delete a shared component globally if it is used on other pages. Save and publish.

The campaign stylesheet also hides the currently published Webflow page elements `#nvabr-main` and `#footer-div` while this campaign is loaded. If Webflow changes those IDs, hide the relevant elements on this page in Designer or update the selectors in `assets/css/app.css`. The Home button points to `https://www.supervity.ai/`; its destination is configurable in `assets/js/config.json`. Popups and third-party forms may have internal scrolling on small screens.
