# Login page map

Files: `html/login.html` → `css/style.css` + `css/login.css` → `js/main.js` + `js/login.js`.

| HTML class | CSS mapping | JavaScript mapping |
| --- | --- | --- |
| `page login-page` | `style.css`: shared page; `login.css`: sign-in layout | `main.js`: shared enhancements |
| `login-main`, `login-card`, `login-photo` | `login.css`: responsive two-column sign-in page and coffee image | None |
| `login-form`, `login-label`, `login-input`, `login-submit` | `login.css`: accessible form layout and controls | `login.js`: validates email/password before showing demo status |
| `form-feedback`, `is-error` | `login.css`: form feedback colors and spacing | `login.js`: displays validation and demo status |
| `site-header`, `nav-list`, `site-footer` | `style.css`: shared navigation and footer | `main.js`: mobile navigation and footer year |

The sign-in form is a front-end demonstration. Real account authentication requires a server-side authentication service.
