# Sadik Al Jarif — Portfolio

A static portfolio for AI/ML engineering, applied machine learning, software engineering, and cybersecurity.

Live site: https://jarif87.github.io

## Design system

- Rounded executive architecture: 8 / 12 / 18 / 24 / 28px radii and full capsule controls.
- Permanent light-cyan palette with soft white cards and restrained teal accents; no dark mode or theme switch.
- Responsive CSS Grid and Flexbox layouts, fixed text slots, and aligned two/three-line descriptions.
- System font stack only. No Google Fonts, icon fonts, UI frameworks, jQuery, animation libraries, or third-party runtime scripts.
- Skills are rendered from `skills.json`; the shared project archive lives in `assets/js/portfolio-data.js`.

## Project structure

```text
.
├── index.html
├── 404.html
├── skills.json
├── assets/
│   ├── css/
│   │   ├── style.css
│   │   └── 404.css
│   ├── images/
│   │   ├── profile-original.webp
│   │   ├── image.JPG
│   │   ├── favicon.jpg
│   │   ├── favhand.png
│   │   └── educat/miu.png
│   └── js/
│       ├── site.js
│       ├── portfolio-data.js
│       ├── script.js
│       ├── contact.js
│       └── 404.js
├── experience/
│   └── index.html
└── projects/
    ├── index.html
    └── script.js
```

## Run locally

`skills.json` is loaded with `fetch()`, so serve the folder over HTTP rather than opening `index.html` directly with `file://`.

```bash
python -m http.server 8080
```

Open http://localhost:8080.

## Editing content

- Update skill groups in `skills.json`.
- Update project titles, summaries, categories, technologies, and source links in `assets/js/portfolio-data.js`.
- Update education, experience, contact, and profile copy in the relevant HTML page.
- The project summaries target 110–130 characters and use a fixed three-line slot so the full copy remains readable. Main-page text slots include a small runtime character-budget audit; out-of-range slots are reported in the browser console.
- Existing dates, organizations, education details, contact links, and project claims were retained from the supplied repository. No new personal claims or dates were added.

## Deployment

Commit the contents of this folder to the `main` branch of `jarif87.github.io`. GitHub Pages will serve `index.html`, the nested routes, and the custom `404.html` page.


## Latest visual revision
This package uses the permanent Light Cyan Executive theme. The header and page sections share a 1200px container; the theme switch is removed; the brand, hero, footer, and route headers use the original profile portrait in circular crops. Decorative counters are removed and skill labels are static pills. See `DESIGN-SPEC.md` and `CHANGELOG.md`.


### Latest visual correction
The current build uses the original circular headshot from `assets/images/image.JPG`, restores the original résumé folder link, removes skill count badges, darkens text contrast, and applies fixed-height text slots across cards and metadata. The footer has a redesigned signature panel and larger Back to top controls.


### Contact form
The contact form uses the EmailJS service, template, and public key already configured in the original portfolio. It sends through the EmailJS `send-form` endpoint using native browser `fetch`, so no EmailJS JavaScript SDK is required. If the service rejects a message, the form shows a direct-email fallback. Test an actual submission after deployment; local syntax checks cannot verify the external EmailJS account/template configuration.
