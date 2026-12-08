# Junzhe Li · Personal Homepage

Live site: https://tulvgengenr.github.io/

An English academic homepage adapted from [w-r-s/academic-homepage-template](https://github.com/w-r-s/academic-homepage-template), based on template commit `3e688b9cdb8928aa90ce2469b932cd4661723f97`.

## Preview locally

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/.

## Publish

In this repository, open **Settings → Pages**, choose **Deploy from a branch**, and select **main / (root)**. GitHub Pages publishes the static files directly. `.nojekyll` disables Jekyll processing. No package installation, API keys, or custom domain is required.

## Update the website

- Edit `index.html` for the introduction, news, experience, project showcases, and publication cards. Organization logos are stored as SVG files in `assets/logos/`; project images and animations are stored in `assets/projects/`; publication thumbnails are stored in `assets/publications/`. Click a paper thumbnail to view its full-size image.
- Edit `stylesheet.css` for appearance and mobile layout; `site.js` handles author expansion, copying the bio, and navigation.
- `publications.json` is a structured reference copy of the publication metadata. Keep MixGRPO and UniF²ace first, then order the remaining papers by publication year, newest first, and by first public release within the same year. The page renders directly from `index.html`; update both when changing publication metadata. Each paper records its image dimensions and original figure source in `image_source`.
- Replace `avatar.jpg` with your preferred portrait, keep the image dimensions in `index.html` in sync, and update the footer date and `sitemap.xml` when publishing changes.
- A CV, awards, and service section can be added when their details are provided.
