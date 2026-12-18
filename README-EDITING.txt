MD ABDULLA PORTFOLIO - V3 (9 PAGES)

PAGES: index, about, skills, education, projects, journey, roadmap, interests, contact
(The certificates page was removed.)

WHAT'S NEW
- New hand-drawn "MD Abdulla" signature; strokes are drawn one by one (hero, footer, loader, page transition).
- Menu button sits at top-right; click it to slide the menu in from the right (Esc or click outside to close).
- Page change: glass shatter. Cracks spread from your click, the page falls apart in shards, and the next page re-assembles (no signature).
- Entry page (first visit only): numbered cards, big 0-100% counter, signature, then WELCOME! burst. Skip button included.
- Circle photo with spinning dashed ring (tilts with the mouse). Soft flashlight glow follows the cursor (desktop).
- UX: skip link, keyboard focus ring, menu focus trap, swipe-to-close menu, page prefetch, form validation focus.
- Menu is on the RIGHT. Entry screen shows 0-100% with a summary of every page and side stickers (first visit only).
- Scroll down: sections rise in with a stagger. Scroll up: they arrive from above.
- Custom cursor (dot + ring, "View" on projects), card spotlight, magnetic buttons, click ripple, back-to-top.
- Loader shows once per visit. All motion is switched off for "reduce motion" users; cursor effects are desktop-only.

EDITING
- Your photo: put profile.jpg inside assets/ (a placeholder shows until then).
- Contact settings: top of script.js (CONFIG).
- Run with VS Code Live Server (open index.html).

V4 ADDITIONS
- Page change: crumpled paper sheet covers the page, then opens on the next page.
- Entry loader: 0-100% in 3 seconds, no signature, 3 bigger stickers on each side. Skip button kept.
- Photo is always a perfect circle. Skills and project cards change colour when touched.
- Ctrl+K (or the Search button): command menu. Sound toggle (bottom-left, off by default).
- Projects: edit projects-data.js (max 4). Search, tag filter and detail popup work automatically.
- 404.html, PWA (manifest.webmanifest + sw.js, needs https or localhost), SEO tags, animated background.
- For Google: after hosting, add your real site URL to a sitemap and canonical link.

V5 CHANGES
- Pointer: one simple dot that grows on links and buttons.
- Page change: page turns into paper, crumples into a ball, then the ball opens on the next page.
- Signature removed everywhere.
- Entry: 2.5 seconds, status text changes while loading, click / Enter / Space skips.
- Menu: all pages in one list (no "Explore more"); items change colour when touched.
- Project search and filter removed. Projects still come from projects-data.js (max 4) with the detail popup.

V6 CHANGES
- Normal system pointer (custom cursor removed).
- Page change: the page itself crumples into a 3D paper ball, then the ball opens into the next page (no white sheet).
- Entry stickers: further left/right and bigger.
- Sound: soft UI sounds (menu, taps, paper crinkle, thud, loader ticks). Off by default, toggle bottom-left.
- UX: press M to open the menu, swipe from the left edge on phones, focus stays inside popups, dock hides while menu is open.

V7 CHANGES
- Blank areas: floating code symbols and slow dashed rings at the sides of every section; sparkles when you click empty space.
- Photo area: glowing halo, orbiting Py / </> / JS badges, twinkling stars, "that's me!" note. The photo stays a perfect circle.
- Cursive signature (hand-written reveal) in the hero and footer of every page. Footer also has "Save as PDF" (print styles included).
- Music: soft lo-fi loop (pads, bass, soft beat, gentle melody) that plays with the Sound button (bottom-left). Off by default; the browser starts it after the first tap.
- Hero typing terminal, tick-able goals (saved in the browser), 404 number-guessing game, secret: type "python", the Konami code, or tap the photo 5 times.
- Journey page: "Today I learned" log + day counter. Projects page: live repos from GitHub.
- ONE FILE TO EDIT: site-data.js (learning log, skill dots, GitHub username, optional start date).
- BEFORE HOSTING: replace __SITE_URL__ with your real address in all .html files, sitemap.xml and robots.txt (needed for link-preview image and SEO). Example: sed -i 's#__SITE_URL__#https://yourname.netlify.app#g' *.html sitemap.xml robots.txt
- Still yours to fill: assets/profile.jpg (real photo), project screenshots, and the contact form key in script.js CONFIG.

V8 CHANGES
- Sound is quieter (effects and music both turned down).
- Blank areas now have hand-drawn doodles that draw themselves, plus small handwritten margin notes (wide screens only). Click on empty space throws little paper bits. The glowing rainbow halo around the photo is gone; the photo (still a circle) now has a marker-style blob, a hand-drawn ring and a piece of tape.
- Paper transition: crinklier edges, more creases and shading (different every time), the ball hops and squashes when it lands, with a matching shadow and sound.
- UX: thin scroll-progress line, Previous/Next page buttons at the bottom of every page, pages preload when you hover or touch a link, contact form keeps your half-written message until it is sent.
- Checked in headless Chromium at 360, 768 and 1440 px wide: no sideways scrolling on any page and no script errors. Not tested on real phones/Safari, and sound could not be listened to here.

V9 CHANGES
- Photo area is back to the original look (ring + stickers only).
- New: keyboard shortcuts (press ? for the list, or g then a letter to jump to a page) and a Share link in the footer (native share sheet on phones, copies the link on desktop).
