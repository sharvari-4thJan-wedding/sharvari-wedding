# Sharvari and Arjun — wedding invitation (4 January 2027)

Static website export for GitHub Pages, adapted from the original groom-first invitation for guests attending the wedding ceremony on Monday, 4 January 2027 at 12:54 PM IST. No ChatGPT service, API key, backend, npm installation or paid hosting is required.

## Quick preview

Extract the ZIP. Open `index.html` in your browser, or serve the folder using `python -m http.server 8000` and open `http://localhost:8000`. The extracted version uses the same Google Fonts stylesheet as the recovered source, so an internet connection is needed for its original typography until fonts are localized. The artwork and code are local.

## Deploy free on GitHub Pages (recommended: self-host the fonts)

1. Sign in at https://github.com and create a new **public** repository, e.g. `wedding-invitation-4-jan`. Do not upload anything you do not want public. GitHub Pages on GitHub Free supports public repositories; the website and artwork will be publicly accessible.
2. Extract this ZIP and upload the **contents** of the folder, not the enclosing directory. Include `index.html`, `style.css`, `script.js`, `assets/`, `tools/`, `.github/workflows/pages.yml`, `.nojekyll`, and this README. If you use GitHub Desktop or Git CLI, hidden files/folders are included when committed. If using GitHub's browser uploader and the hidden workflow directory is missed, create `.github/workflows/pages.yml` using Add file > Create new file and paste the supplied workflow contents.
3. Commit to the `main` branch. Open the repository's **Settings > Pages** and set the source to **GitHub Actions**.
4. Open the **Actions** tab, choose **Publish wedding invitation**, select **Run workflow**, and choose `main` if a run has not started automatically. The workflow downloads the original Google Fonts web assets and their open-font licenses into the deployment copy, rewrites the font stylesheet to local paths and publishes the static files. No live connection to Google Fonts is required in the deployed version after a successful build.
5. Once the run is green, the Pages settings will show the link. A typical project URL is `https://YOUR-GITHUB-USERNAME.github.io/wedding-invitation-4-jan/`.
6. Open the live link in Safari on an iPhone and Chrome on an Android phone; test the envelope, countdown, and both directions links. Share the live link with guests only after verifying the destination and all content.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

### Alternative: branch deployment without a workflow

Choose **Settings > Pages > Deploy from a branch > main > /(root)**. The site works as plain static files immediately after deployment. This option uses the existing online Google Fonts link, unless you first run `python tools/vendor_fonts.py .` on a machine with internet access and commit the resulting files. No Python is needed at runtime. If you run the font script, commit the changed `index.html` and `assets/fonts/` directory. The workflow is the preferred option for local typography.

## File structure

- `index.html` — original HTML and SVG artwork, with updated map controls.
- `style.css` — original layout, responsive styles, visual effects, with minimal map-control CSS.
- `script.js` — original countdown, envelope and animations, with calendar removed and address-copy logic added.
- `assets/images/` — 8 relevant original embedded WebP files, extracted without modification or recompression.
- `tools/vendor_fonts.py` — downloads the original Cormorant Garamond, Great Vibes and Jost webfonts and license notices; no third-party Python packages required.
- `.github/workflows/pages.yml` — optional automated static deployment with local fonts.
- `.nojekyll` — prevents Jekyll from changing static files.

## What was preserved and what changed

Original hero artwork (desktop and mobile), floral artwork, 3D couple emoji illustrations, wedding scene, venue map illustration, wax-seal envelope reveal, countdown to 4 January 2027 at 12:54 PM IST, scrolling flight path, petals, glitter, cursor/tap glow, and wish lanterns are preserved from the recovered source. The schedule contains only the wedding ceremony. The single illustrated wedding card is static and does not require JavaScript. No real couple photographs/photo gallery are present in that saved version; no new or substitute photos were added. The live ChatGPT-hosted site could not be reached for comparison, so later edits cannot be independently confirmed.

Changes: split the HTML/CSS/JS and image files into relative paths, removed the calendar button and code in line with the prior request, kept the venue/address, added direct same-tab HTTPS Google and Apple Maps links (no popup or JS navigation), added Copy address with fallback, and guarded the ResizeObserver for older browsers. Added a favicon from the existing couple artwork. All maps links omit an origin so the maps app or site can request the guest's current location; app availability and OS/browser behavior determine whether they open an installed app or a web page. The website itself does not request location permission. Apple Maps may not be available in all browsers. The destination uses the recovered venue address; confirm the pin before sharing.

Google Maps reference: https://developers.google.com/maps/documentation/urls/get-started
Apple Maps reference: https://developer.apple.com/library/archive/featuredarticles/iPhoneURLScheme_Reference/MapLinks/MapLinks.html

## QA and remaining checks

- Verified all 8 retained image payloads against the original ZIP with SHA-256; identical bytes.
- Checked all local image references and the JavaScript/Python syntax.
- Chromium checks passed at 1440×900, 390×844 and 320×568: envelope reveal, ticking countdown, wedding-only card with original illustration, address-copy feedback, wish lanterns, glow canvas, loaded images, no horizontal overflow and no uncaught JavaScript errors. Local/external navigation was blocked, so these checks used a temporary inlined copy of the packaged source and artwork. Native map app launches, live font retrieval and GitHub deployment still require live checks.
- Original font binaries are not in this ZIP because the source referenced Google Fonts and network retrieval was unavailable. The included workflow is designed to bundle them at deployment; the workflow's live download has not been tested here.

## Editing later

Edit `index.html` for visible invitation text and the wedding ceremony details, `script.js` for the countdown, and `style.css` for visual styling. If the venue changes, update the visible address, both map links and the copy-address string. Keep asset paths relative (`./assets/...`) so a GitHub Pages repository subpath works. The countdown uses an explicit IST UTC offset (+05:30) regardless of the guest's timezone.

Bride-first edition: all displayed names and the envelope seal use S&A; the bride card comes before the groom card, and the original paired footer emoji is mirrored. Original image files are unchanged.
