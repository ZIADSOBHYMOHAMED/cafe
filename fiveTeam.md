# Five Team Website Study Plan

This plan is for beginners. Study slowly and use the steps in order. You do not need to memorize code. Your goal is to understand what each part does and explain it in your own words.

## How the team will work

The five assignments connect to each other:

1. Said studies the shared colors, text, buttons, and home page layout.
2. Saied studies the About page and the shared navigation used on every page.
3. Ziad Sobhy studies the menu page and its category filter.
4. Ziad Mohamed studies the sign-in page and its form checks.
5. Selem studies the Visit and Craft pages, shared JavaScript, and how the pages fit together.

Everyone should use the same shared styles in `css/style.css`. When one person finds something that affects another person's page, explain it to that person before changing it.

## 1. said mohamed — Home page and shared design basics

### Files to study

- `index.html`
- `css/home.css` — study the whole file, including every mobile-screen section.
- `css/style.css` — study the exact shared parts listed below.

### In `index.html`, study

- The `<head>`: page title, description, CSS links, and `js/main.js` link.
- The page structure: `header`, `nav`, `main`, `section`, `figure`, `img`, and `footer`.
- Classes: `page`, `index-page`, `site-header`, `logo`, `main-nav`, `nav-list`, `nav-item`, `nav-link`, `page-main`, `skip-link`, `hero`, `hero-copy`, `hero-actions`, `button`, `button-primary`, `text-link`, `hero-visual`, `image-caption`, `home-intro`, `section-heading-row`, `home-cards`, `feature-card`, `feature-card-label`, `home-cta`, `site-footer`, `footer-inner`, `footer-contact`, and `footer-bottom`.
- Links from the home page to About, Menu, Craft, Visit, and Sign in.
- Image paths and the purpose of each image's `alt` text.

### In `css/home.css`, study

- The home hero: `.hero`, `.hero-copy`, `.hero-actions`, `.hero-visual`, and `.image-caption`.
- The introduction and cards: `.home-intro`, `.section-heading-row`, `.home-cards`, `.feature-card`, and `.feature-card-label`.
- The final call-to-action: `.home-cta`.
- Every `@media` block. These rules rearrange the page on tablet and phone screens.

### In `css/style.css`, study

- The shared color and font names inside `:root`.
- Basic page rules: `*`, `html`, `body`, `img`, `a`, and `:focus-visible`.
- Shared page width and spacing: `.page-main`, `.content-width`, and `.section-pad`.
- Shared text and buttons: `.eyebrow`, `h1`, `h2`, `h3`, `.button`, `.button-primary`, `.button-light`, and `.text-link`.

### Teach the team

Show how one color from `:root` is reused in a button or heading. Then show one home section becoming a single column on a small screen.

## 2. saied omar — About page and shared navigation

### Files to study

- `html/about.html`
- `css/about.css` — study the whole file, including its responsive rules.
- `css/style.css` — study the navigation rules listed below.

### In `html/about.html`, study

- The `<head>` links to `style.css`, `about.css`, and `main.js`.
- The shared header and navigation: `site-header`, `logo`, `main-nav`, `nav-list`, `nav-item`, and `nav-link`.
- The page sections: `story-hero`, `story-copy`, `story-image`, `values-section`, `values-grid`, `value-card`, `contact-section`, and `contact-list`.
- The repeated shared footer and its contact information.
- The `id="contact"` link target and how a link jumps to it.

### In `css/about.css`, study

- The story and image: `.story-hero`, `.story-copy`, and `.story-image`.
- The values cards: `.values-section`, `.values-grid`, and `.value-card`.
- Contact information: `.contact-section` and `.contact-list`.
- Both `@media` blocks and what changes on smaller screens.

### In `css/style.css`, study

- `.site-header`, `.logo`, `.main-nav`, `.nav-list`, `.nav-link`, `.nav-item.active .nav-link`, and `.nav-toggle`.
- The mobile navigation rules inside `@media (max-width: 760px)`.

### Teach the team

Explain how the same navigation appears on every page and how the active page is marked. Coordinate with Selem, who studies how `main.js` opens and closes the mobile menu.

## 3. ziad sobhy — Menu page and category filter

### Files to study

- `html/menu.html`
- `css/menu.css` — study the whole file, including every responsive rule.
- `js/menu.js` — study the whole file, one step at a time.

### In `html/menu.html`, study

- The `<head>` links to `style.css`, `menu.css`, `main.js`, and `menu.js`.
- The menu introduction and price note: `.menu-intro` and `.sample-price-note`.
- The menu categories: `.menu-layout`, `.menu-section`, `.menu-section-heading`, `.menu-heading`, `.menu-items`, `.menu-item`, and `.item-price`.
- The photo section: `.menu-photo-note`.
- The category section IDs such as `coffee`, `iced`, and `bakery`, and how links can point to them.

### In `css/menu.css`, study

- The page start and introduction: `.menu-page .page-main`, `.menu-intro`, and `.sample-price-note`.
- The filter appearance: `.menu-filters`, `.menu-filter`, `.menu-filter[aria-pressed="true"]`, and `.menu-filter-status`.
- The menu cards and rows: `.menu-layout`, `.menu-section`, `.menu-section-heading`, `.menu-items`, `.menu-item`, and `.item-price`.
- The image banner: `.menu-photo-note` and its image and caption rules.
- Both `@media` blocks and how the menu becomes one column on a phone.

### In `js/menu.js`, study

- How the script finds the menu page and its sections with `querySelector`.
- How it creates filter buttons using `createElement`.
- How a click event hides or shows categories.
- How `aria-pressed` and the status message tell visitors which filter is selected.

### Teach the team

Click each category filter and explain the path: button click → JavaScript event → menu section shown or hidden. Coordinate with Selem about the shared navigation script, which also uses click events.

## 4. ziad mohamed — Sign-in page and form checks

### Files to study

- `html/login.html`
- `css/login.css` — study the whole file, including its phone-screen rules.
- `js/login.js` — study the whole file, step by step.
- The image `img/coffee.png`.

### In `html/login.html`, study

- The `<head>` links to `style.css`, `login.css`, `main.js`, and `login.js`.
- The form: `.login-form`, `.login-label`, `.login-input`, and `.login-submit`.
- The input attributes `type`, `name`, `autocomplete`, `required`, and `minlength`.
- The feedback message: `.form-feedback`, `role="status"`, and `aria-live`.
- The image path `../img/coffee.png` and its alternative text.

### In `css/login.css`, study

- The two-column page and form card: `.login-main` and `.login-card`.
- Labels and inputs: `.login-label`, `.login-input`, and `.login-input:focus`.
- The button and feedback: `.login-submit`, `.form-feedback`, and `.form-feedback.is-error`.
- The photo and its caption: `.login-photo`.
- The `@media` rule that stacks the photo below the form on a small screen.

### In `js/login.js`, study

- How the script finds the form and inputs.
- What `submit` and `preventDefault()` do.
- How email and password validity are checked.
- How the script focuses the field with an error and shows feedback.

### Teach the team

Demonstrate a blank form, an invalid email, and a valid-looking entry. Explain that the page checks form entries only; real account sign-in needs a secure server service. Coordinate with Said about shared button styling.

## 5. selem — Visit and Craft pages, shared JavaScript, and final connections

### Files to study

- `html/visit.html` and `css/visit.css` — study both whole files.
- `html/reviews.html` and `css/reviews.css` — study both whole files. This page is called “Our craft” in the navigation.
- `js/main.js` — study the whole file, in three small parts.
- `css/style.css` — study the footer and back-to-top rules listed below.

### In `html/visit.html`, study

- The page introduction: `.visit-hero`.
- The location, hours, email, and phone cards: `.visit-details` and `.visit-detail-card`.
- The sample-information note: `.placeholder-reminder`.
- The shared navigation and footer, and how their links match the other pages.

### In `css/visit.css`, study

- `.visit-page .page-main`, `.visit-hero`, `.visit-details`, `.visit-detail-card`, and `.placeholder-reminder`.
- The mobile rules that stack the detail cards.

### In `html/reviews.html` and `css/reviews.css`, study

- The Craft page sections: `.craft-hero`, `.craft-details`, `.craft-heading`, `.craft-list`, and `.beans-banner`.
- The image, caption, and numbered craft list.
- Every selector and both responsive `@media` blocks in `reviews.css`.

### In `js/main.js`, study

1. **Mobile navigation:** `.site-header`, `.main-nav`, `.nav-list`, the generated `.nav-toggle`, and the open/close click behavior.
2. **Footer year:** how `[data-current-year]` is updated to the current year.
3. **Back to top:** how `.back-to-top` is created, shown after scrolling, and returns the visitor to the top.

### In `css/style.css`, study

- Footer: `.site-footer`, `.footer-inner`, `.footer-contact`, `.footer-bottom`, and `.footer-brand`.
- Back-to-top button: `.back-to-top` and `.back-to-top.is-visible`.
- Footer and navigation responsive rules inside the `@media` blocks.

### Teach the team

Show how all pages load `main.js`, and point out one feature it adds to every page. Then check with the other four people that their pages use the same navigation and footer links.

## Simple study routine for everyone

For each assigned file, take these steps:

1. Read one small section, then pause.
2. Find the same class name in the HTML and CSS. Draw a line between them in your notes.
3. If JavaScript uses that class, find the matching line in the JS file too.
4. Open the page in a browser and try the part you studied.
5. Explain it to a teammate using simple words. Ask them to explain it back.

### Shared class example

`class="menu-item"` in `html/menu.html` → `.menu-item` in `css/menu.css` → JavaScript does not control this class. This means CSS styles the menu row, while JavaScript is used for the filters instead.

### Team finish line

At the end, each person should be able to show their assigned page, name its HTML/CSS/JS files, explain its main classes, and describe how it connects to at least one other teammate's work.
