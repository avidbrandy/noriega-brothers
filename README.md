# Noriega Brothers website

Static one-page site for Noriega Brothers Towing & Scrap Car Buyers (San Antonio, TX).
Plain HTML/CSS/JS, with no build step, so it runs as-is on GitHub Pages.

```
index.html            the page
404.html              shown for unknown URLs
assets/css/style.css  styling
assets/js/script.js   mobile menu, gallery lightbox, quote form
assets/images/        photos, logo, favicon, service-area map
.nojekyll             tells GitHub Pages to serve files as-is
```

## Edit

- Phone / email / address: search `index.html` for `336-5063`, `noriegabt@gmail.com` and `Quintana`
  (also in the JSON-LD block near the top, and in `assets/js/script.js` for the form's email address).
- Photos: replace the files in `assets/images/` using the same names.

## Preview locally

```
python -m http.server 8000
```

then open http://localhost:8000

## Publish (GitHub Pages)

Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`**.
For a custom domain, add it under *Pages → Custom domain* (GitHub creates the `CNAME` file) and point DNS at GitHub.
