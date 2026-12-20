# ShivShambhu Technologies: Creative & Advertising Agency

Static website (HTML5, CSS3, vanilla JavaScript). No build step, no dependencies.
This project is separate from the `shivshambhu-website` repository.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | All page content and SEO metadata |
| `css/styles.css` | Design system and responsive layout |
| `js/main.js` | Menu, hoarding preview, animation pause, floating button |
| `gallery.html` | Creative portfolio and gallery page (filters, lightbox, video showcase) |
| `css/gallery.css`, `js/gallery.js` | Gallery styles and behaviour |
| `studio.html` | Creative Studio: Ad Creator, before/after slider, campaign ideas, scope planner, WhatsApp enquiry builder |
| `css/studio.css`, `css/preview.css` | Studio styles; full-screen creative preview styles (shared with the gallery) |
| `js/studio-core.js` | Studio navigation and the shared state that lets each tool prefill the next |
| `js/studio-data.js` | Predefined content: categories, campaign types, styles, audiences, objectives, idea library |
| `js/ad-creator.js`, `js/compare.js`, `js/explorer.js`, `js/estimator.js`, `js/enquiry.js` | One file per Studio tool |
| `js/pricing-config.js` | Scope planner prices. **All `null` until you add real prices** (see below) |
| `js/creatives-data.js`, `js/preview.js` | Metadata for all 19 gallery pieces and the full-screen preview used by the gallery and the Studio |
| `assets/gallery/` | 14 demo images (`images/full`, `images/thumbs`) and 5 MP4 videos with poster images (`videos/`) |
| `assets/` | Favicon, social sharing image, self-hosted fonts (OFL licences included) |
| `404.html`, `sitemap.xml`, `.nojekyll` | GitHub Pages support |

## Preview locally

Open `index.html` in a browser, or run `python -m http.server 8000` and visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Sign in to GitHub as `shivshambhuweb-techno`.
2. Create a **public** repository named `shivshambhu-ad-agency`. Do not add a README.
3. On the empty repository page choose **uploading an existing file**.
4. Unzip the package and drag the **contents** of the folder (not the folder itself) into the upload area.
   `index.html` must end up at the top level. Commit to `main`.
5. Go to **Settings > Pages**. Source: **Deploy from a branch**. Branch: `main`, folder `/ (root)`. Save.
6. Wait a few minutes, then open
   <https://shivshambhuweb-techno.github.io/shivshambhu-ad-agency/>

`.nojekyll` is a hidden file and may be skipped by drag and drop. The site works without it.

Using Git instead, from inside the unzipped folder:

```bash
git init -b main
git add .
git commit -m "Launch agency website"
git remote add origin https://github.com/shivshambhuweb-techno/shivshambhu-ad-agency.git
git push -u origin main
```

## If the web address changes

For a custom domain or a different account or repository name, update the address in
`index.html` (canonical, `og:url`, `og:image`, JSON-LD), `sitemap.xml` and the link in `404.html`.

## Content rules

The showcase uses invented businesses and is labelled as demonstration concepts.
Add client work, testimonials or results only when they are real and you have permission.

## Gallery content

Every piece in the gallery is a Concept Project made for a fictional brand and is labelled as such,
in the page and inside each image or video. The videos are silent motion graphics rendered as H.264 MP4 files.

## Creative Studio (`studio.html`)

Five client-side tools that feed each other. Nothing is sent anywhere; the visitor's answers stay in the browser tab
(`sessionStorage`) until they press the WhatsApp or email button.

1. **Ad Creator.** Draws an original ad on a canvas from the visitor's business name, category, campaign type, style and message. Download as PNG, or reset.
2. **Before and after.** Draggable, keyboard-accessible slider comparing a deliberately basic first draft with our concept. All fictional brands, labelled as demonstrations.
3. **Campaign ideas.** Category, audience and objective select predefined ideas and matching demo creatives. No predictions, no results.
4. **Scope planner.** Quantities and scope for the services. Shows an itemised scope and a custom-quote route. Shows money only if you configure prices.
5. **Enquiry builder.** Five steps, then the visitor reviews and can edit the exact message before opening `https://wa.me/917972345200?text=...`. Email and copy fallbacks included.

The gallery now opens a full-screen preview (objective, audience, concept, design approach, DEMO / CONCEPT PROJECT badge).

### Turning on price estimates

The agency has not published prices, so `js/pricing-config.js` ships with every price set to `null`
and `enabled: false`. The planner then lists the scope and says "Quoted in writing". To show an indicative estimate:

1. Open `js/pricing-config.js`.
2. Replace `null` with a number (`1500`) or a range (`[1500, 2500]`) for each line you want priced.
   Items are priced per unit; branding per project; ads management per month.
3. Set `enabled: true`. Lines left as `null` stay "quoted on request" and are not added to the total.
4. Adjust the `disclaimer` wording if your terms change.

### Editing Studio content

All wording for ideas, audiences, objectives and categories is in `js/studio-data.js`.
Gallery details (objective, audience, concept, approach) are in `js/creatives-data.js`.
When you add a gallery piece, add its tile to `gallery.html` (with a `data-id`) and an entry in `creatives-data.js`.
