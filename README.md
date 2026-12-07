# Santa's World — Webflow campaign

A Webflow-embeddable Christmas campaign, separated into scene markup, CSS, JavaScript, media, and configuration. No build tool is needed. The Webflow embed is a small loader; changes to scenes are made in the relevant repository files, **not** pasted into Webflow.

## Scene order

Village → Santa's Calling → Decorate the Tree → Santa's Desk → Special Delivery → Christmas Future.

The original next-arrow controls advance in this order. Village buildings also open their matching scenes. The future scene uses its original observatory background; the tree scene is kept mounted but hidden while the future loads and displays, so it does not flash during the transition and revisiting the tree from the village preserves any ornaments. Every scene’s back button returns to the village overview. After all five ornaments are hung and the final gift is closed, the all-gifts list opens automatically. Reloading the browser resets the experience.

## Repository layout

```text
assets/
  css/app.css                    Webflow host / dialog styles
  js/app.js                      Loader, navigation and report dialog
  js/config.json                 Report, checklist, gift and video URLs
  media/<scene>/                 Scene images, served through jsDelivr
scenes/
  village/                       Intro and clickable village
  calling/                       Santa's Calling
  tree/                          Decorate the Tree and AI Bingo popup (candy-cane border on the bingo card)
  desk/                          Santa's Desk and report prompt
  delivery/                      Special Delivery and checklist
  future/                        Christmas Future
  # Each scene contains markup.html, scene.css and scene.js
  # tree/ also has bingo.html, bingo.css and bingo.js
webflow/embed.html               Short snippet to paste into Webflow
preview/index.html               Local-only test page
scripts/check.mjs                Basic, dependency-free checks
```

The scene HTML contains the original inline SVG illustrations and structural markup. External image files live under `assets/media`. Each scene runs inside an isolated frame to avoid clashes between duplicate IDs and global CSS in the original scenes. GSAP and font files use pinned jsDelivr npm URLs in `assets/js/app.js`; the scene files and media use jsDelivr GitHub URLs derived from the loader's URL. The Jotform and checklist are intentionally served by their original external providers.

## Publish the repository

1. Create a **public** GitHub repository, or upload the contents of this folder to the root of an existing public repository. The folders `assets`, `scenes`, and `webflow` must be at the same repository level. Do not put the outer `christmas-2026-webflow` folder inside the repo unless you also add that folder to the script URL.
2. Commit and push all files. Copy the full commit SHA from GitHub (or create a release tag). The repository must be public for jsDelivr to fetch it.
3. Open `webflow/embed.html`. Replace `YOUR-ORG`, `YOUR-REPO`, and `YOUR-COMMIT` in the script URL. For example, a repo `https://github.com/example/christmas-2026` at commit `abc123...` would use `https://cdn.jsdelivr.net/gh/example/christmas-2026@abc123.../assets/js/app.js`. Use the actual complete SHA; this is only an example, not an existing URL.
4. Verify the resulting jsDelivr `app.js` URL opens in a browser. If the repo is new, allow a short time for jsDelivr to fetch it.

## Install in Webflow

1. In Webflow Designer, open the target page and find the existing Christmas **Code Embed** element.
2. Replace the old embed entirely with the contents of `webflow/embed.html`, after substituting the real GitHub values. Do not paste the scene HTML, CSS, JS, or the preview page into Webflow.
3. Save and close the embed. Remove any older copy of this campaign from page or site custom code to prevent double initialization.
4. Publish the site and test the published page on desktop and mobile. The embed may not run in the Designer canvas. Place it in a full-width container with no restrictive height or padding.

After changing any CSS, JS, markup, config, or media: commit and push the changes, then update **only the commit SHA in the Webflow script URL** and republish. This pins one consistent release and avoids stale jsDelivr files. A mutable `@main` URL is convenient for development but may be cached, so it is not recommended for production.

## Full-screen page and Home button

The campaign uses the full dynamic viewport and has a Home button with the Supervity icon linking to the Supervity homepage. Home is at the upper left in the village and upper right in other scenes. `assets/css/app.css` hides the existing Webflow elements `#nvabr-main` and `#footer-div` on pages that load this campaign stylesheet. For a clean Webflow page, remove or hide the header and footer there as well (without changing shared components on other pages). If the Webflow element IDs change, update those selectors. The Home destination can be changed with `links.home` in `assets/js/config.json`.

## Mobile touch and scrolling

The campaign is a standalone full-screen page with page scrolling locked to reduce mobile bounce and white gaps. Horizontal swipes still pan the village, and ornaments still support touch dragging. Popups and third-party forms may have their own scrollable content. Do not use this layout on a page where other content needs to scroll underneath it.

## Configuration

Edit `assets/js/config.json` before committing:

- `links.deskReport` is the Thanksgiving AI Employee Opportunity Assessment Jotform. It opens as a popup manually or after all desk tasks complete.
- `links.checklist` is the Thanksgiving 2027 AI Readiness Checklist PDF, which opens in a new tab.
- The Bingo ornament opens the game directly; the all-gifts list also opens the built-in popup from `scenes/tree/bingo.html`, `bingo.css`, and `bingo.js`. Its `links.bingo` value is not used. The popup loads html2canvas 1.4.1 from jsDelivr on demand for image export; its marks persist while the tree scene stays mounted.
- `links.holidayList` points to the Holiday Playbook 2027 PDF in this repository via jsDelivr. It opens from the second tree ornament and the all-gifts list.
- `links.tokenGuide`, `wallpapers`, and `report` are intentionally blank because matching URLs were not provided. Their buttons do nothing until configured. `report` is the tree's Gartner/EMQ gift, not the desk assessment.
- `videos.main`, `t1`, `t2`, and `t3` are blank until you add direct video URLs. A Jotform or other destination may have separate privacy, cookie and security requirements.

Scene sound-effect controls are hidden and scene sound effects are muted. Video audio, when supplied, is controlled by the video player.

## Local development and checks

Run from the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/preview/` in a browser. Serve over HTTP rather than opening the preview file directly, because the loader fetches scene files. The preview still requires an internet connection for fonts, GSAP, and external destinations.

To check basic file presence and JavaScript syntax (requires Node.js):

```sh
node scripts/check.mjs
```

Also manually test the published Webflow page, including the next arrows, each village hotspot, report popup, both AI Bingo entry points, Bingo download/share, gift links, keyboard close, mobile widths, and future scroll. The script checks are not a substitute for browser testing. Webflow or site CSP settings must permit jsDelivr, `srcdoc` frames, Jotform, and the configured destinations.

## Source

Adapted from `vishaltestin/supervity-chirstmas`, commit `7068c75a4e575b22d18d8d8404ce01855ab966ef`, and the Thanksgiving repository for the form and checklist destinations. Verify that you have the appropriate rights to publish the supplied assets and third-party content.
