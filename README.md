# Santa's World — Webflow campaign

A Webflow-embeddable Christmas campaign, separated into scene markup, CSS, JavaScript, media, and configuration. No build tool is needed. The Webflow embed is a small loader; changes to scenes are made in the relevant repository files, **not** pasted into Webflow.

## Scene order

Village → Decorate the Tree → Santa's Desk → Special Delivery → Christmas Future. The first house is temporarily labelled Revealing Soon and is not enterable. The third building opens the AI Opportunity Report scene, while the fifth opens the fortune/globe scene; the village illustrations remain in place.

After the opening letter, the camera opens the village overview. A small letter button at the bottom left lets visitors read it again. The available destinations can be selected directly; their labels appear on hover or keyboard focus. Animated elves use the supplied add-on. Previous and Next follow the available order; Previous on the first section returns to the village, and the last section shows Previous only. Go to North Pole returns to the village overview. The tree stays mounted during scene changes, preserving its ornament state until reload. The bell is temporarily hidden; the snowflake opens the Supervity Academy gift. There is no all-gifts popup or Santa completion message.

## Section links

The loader accepts the following fragments on the campaign page (for example, `https://www.supervity.ai/christmas-2026#santas-desk`). Each link opens the appropriate scene directly, without the intro:

- `#santas-calling` — North Pole overview, with the first house marked Revealing Soon until it is available.
- `#decorate-the-tree` — tree decorations.
- `#santas-desk` — third building, the AI Opportunity Report scene.
- `#special-delivery` — delivery and checklist.
- `#christmas-future` — fifth building, the globe and fortune.

In-app section navigation updates the URL fragment; changing a recognized fragment while the page is open navigates to that scene. Go to North Pole clears these section fragments.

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

The campaign uses the full dynamic viewport. A Supervity-logo Home icon appears in the village and links to the Supervity homepage. The muted three-second video plays once on Next and village destination clicks, but not on page load, Previous or Go to North Pole. It uses a text fallback if playback fails. Other sections have Go to North Pole at the upper left and Previous/Next at the bottom right. `assets/css/app.css` hides the existing Webflow elements `#nvabr-main` and `#footer-div` on pages that load this campaign stylesheet. For a clean Webflow page, remove or hide the header and footer there as well (without changing shared components on other pages). If the Webflow element IDs change, update those selectors. The Home destination can be changed with `links.home` in `assets/js/config.json`.

## Mobile touch and scrolling

The campaign is a standalone full-screen page with page scrolling locked to reduce mobile bounce and white gaps. The portrait village uses arrows and swiping to explore its locations; ornaments support touch dragging. Popups and third-party forms may have their own scrollable content. Do not use this layout on a page where other content needs to scroll underneath it.

## Configuration

Edit `assets/js/config.json` before committing:

- `links.deskReport` is the Thanksgiving AI Employee Opportunity Assessment Jotform. Both a manual click and the automatic action after desk tasks complete open the form in the in-page popup.
- `links.checklist` is the supplied Holiday Playbook 2027 PDF URL for the readiness gift, which downloads without opening another tab when the host allows cross-origin access; otherwise it opens in the same tab.
- The Bingo ornament opens the game directly; the built-in popup uses `scenes/tree/bingo.html`, `bingo.css`, and `bingo.js`. Its `links.bingo` value is not used. The popup loads html2canvas 1.4.1 from jsDelivr on demand for image export; its marks persist while the tree scene stays mounted.
- `links.holidayList` points to the Holiday Playbook 2027 PDF in this repository via jsDelivr. It opens from the second tree ornament and is automatically downloaded.
- `links.report` is the tree's Gartner/EMQ report gift and points to the Supervity report page; it is separate from the desk assessment.
- `links.tokenGuide` and the legacy `wallpapers` setting are blank; the bell remains hidden, and the snowflake now uses `links.academy` instead.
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

Also manually test the published Webflow page, including Previous/Next, each village hotspot, the report popup, AI Bingo, PDF downloads, gift links, keyboard close, mobile widths, and future scroll. The script checks are not a substitute for browser testing. Webflow or site CSP settings must permit jsDelivr, `srcdoc` frames, Jotform, and the configured destinations.

## Source

Adapted from `vishaltestin/supervity-chirstmas`, commit `7068c75a4e575b22d18d8d8404ce01855ab966ef`, and the Thanksgiving repository for the form and checklist destinations. Verify that you have the appropriate rights to publish the supplied assets and third-party content.

### Gift and form behavior
Tree gift reveals appear shortly after an ornament is placed; the tree finale no longer shows Santa or a speech bubble. The readiness checklist shows download preparation, blocks duplicate starts while preparing, and offers a retry if preparation fails. Jotform links open in the in-page assessment dialog.

### Faster entry and scene transitions
Direct links and quiet navigation display a small matching scene preview while the interactive scene loads. Forward navigation prepares the next scene during the three-second clip, but starts its entrance animation only after the clip. Very slow connections can still require additional loading; on failure an error message is shown. The Webflow embed also needs updating to show a preview before app.js loads.

### Mobile layout and loading video
Phones use a closer village that can be swiped or panned with the left and right arrows. Section Previous/Next controls are circular buttons on opposite sides; tree gift cards sit higher. The existing mobile loading video is used on phones, while desktop keeps its original clip.

### Snowflake gift
The snowflake ornament opens the navy-and-gold ‘The Gift That Keeps on Giving’ card. Its Start Learning for Free button links to `links.academy` in `assets/js/config.json` (Supervity Academy). The separate bell ornament remains unavailable.
