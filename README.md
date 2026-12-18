# fabian.57: personal landing page

Personal landing page for **Fabian Greavu**: Senior AI Engineer at **Made To Sell**, ML / GenAI & Computer Vision engineer in Florence, freelancer with **Gear 57** and organizer of **GDG Firenze**.

- Plain HTML, CSS and JavaScript, with no build step and no dependencies
- Bilingual: **English / Italiano** switch, remembered across visits
- Dark "neural" theme with an animated neural-network hero

## Structure

```
index.html          page markup (text nodes carry data-i18n keys)
css/style.css       theme, layout, responsive rules, animations
js/i18n.js          EN / IT dictionaries + language switcher
js/main.js          nav, typing headline, scroll reveals, neural canvas
assets/             avatar and favicon
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000  (or http://localhost:8000/?lang=it)
```

## Languages

The language is chosen in this order: the `?lang=en|it` URL parameter, the last choice saved in `localStorage`, the browser language, and finally English.

To edit the copy, change the strings in [`js/i18n.js`](js/i18n.js). Every key used in `index.html` (`data-i18n`, `data-i18n-html`, `data-i18n-attr`) must exist in both the `en` and `it` dictionaries. To add a language, add a dictionary, add it to `SUPPORTED`, and add a button with `data-lang="xx"` to the switchers.

## Deploy

It's a static site, so any static host works. On GitHub Pages: push to `main`, then go to **Settings → Pages → Deploy from branch → main / (root)**.
