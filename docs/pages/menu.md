# Menu page map

Files: `html/menu.html` → `css/style.css` + `css/menu.css` → `js/main.js` + `js/menu.js`.

| HTML class | CSS mapping | JavaScript mapping |
| --- | --- | --- |
| `page menu-page` | `style.css`: shared page; `menu.css`: menu layout | `main.js`: shared enhancements |
| `menu-intro`, `menu-layout`, `menu-section`, `menu-item` | `menu.css`: menu headings, category panels, and items | `menu.js`: identifies category sections for filters |
| `menu-filters`, `menu-filter`, `menu-filter-status` | `menu.css`: filter controls and status | `menu.js`: creates filters and toggles categories |
| `menu-photo-note` | `menu.css`: menu image banner | None |
| `site-header`, `nav-list`, `site-footer` | `style.css`: shared navigation and footer | `main.js`: mobile navigation and footer year |
