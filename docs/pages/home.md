# Home page map

Files: `index.html` → `css/style.css` + `css/home.css` → `js/main.js`.

| HTML class | CSS mapping | JavaScript mapping |
| --- | --- | --- |
| `page index-page` | `style.css`: shared page; `home.css`: home-only layout and sections | `main.js`: responsive menu, footer year, back-to-top |
| `site-header`, `main-nav`, `nav-list`, `nav-link` | `style.css`: shared navigation and responsive menu | `main.js`: creates and controls `.nav-toggle` |
| `hero`, `hero-copy`, `hero-visual`, `hero-actions` | `home.css`: home hero and image presentation | None |
| `home-intro`, `home-cards`, `feature-card` | `home.css`: home feature cards | None |
| `home-cta` | `home.css`: home call-to-action | None |
| `site-footer`, `footer-bottom` | `style.css`: shared footer | `main.js`: updates `[data-current-year]` |
