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
