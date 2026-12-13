# omar.itekx.co

My portfolio in English and Hebrew. Static pages, no dependencies, hosted on GitHub Pages.

- `src/page.mjs` holds the text and layout for both languages.
- `assets/` holds the styles and the small script.
- `node build.mjs` writes `index.html` (English) and `he/index.html` (Hebrew). Commit the result.

To run it locally: `python3 -m http.server 8080`, then open http://localhost:8080.
