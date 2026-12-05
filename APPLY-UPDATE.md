# Apply the mobile refinements

This is a partial update based on the published repository commit `c835c79c7bc587cf33a571fec8d4eadd90fa2116`. It is not a replacement for the whole repository.

1. Extract the ZIP, keeping its folder structure.
2. Merge `assets` and `scenes` into your local `supervity-ai/christmas` repository, replacing files with the same names. Include the NEW `assets/media/shared/supervity-icon-black.png` file. Replace the root README.md too. Do not delete other repository files. APPLY-UPDATE.md is optional.
3. Commit and push the changes to GitHub. Send the new commit URL or SHA to get the updated Webflow embed.
4. In Webflow, open the Christmas page's Code Embed, replace the entire old snippet with the new one, save, and publish. The existing pinned snippet will not load the new changes automatically.

The standalone campaign now locks outer-page scrolling and fills the dynamic viewport to reduce mobile rubber-banding and white gaps. The village still pans horizontally, and ornaments still drag; popups and third-party forms can scroll internally. Each scene's back button returns to the village overview; Home goes to the Supervity homepage. The user-provided Supervity icon is in the repository and loaded through jsDelivr.
