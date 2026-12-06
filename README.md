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

- Edit `index.html` for the introduction, news, publication cards, and project links.
- Edit `stylesheet.css` for appearance and mobile layout; `site.js` handles topic filtering, author expansion, copying the bio, and navigation.
- `publications.json` is a structured reference copy of the publication metadata. The page renders directly from `index.html`; update both when changing publication metadata.
- Replace `avatar.jpg` with your preferred portrait, keep the image dimensions in `index.html` in sync, and update the footer date and `sitemap.xml` when publishing changes.
- A CV, awards, and service section can be added when their details are provided.

## Content sources

Position, research responsibilities, education, advisor, email, and personal belief were provided directly by Junzhe Li. Public information was checked on December 7, 2026:

- Google Scholar: https://scholar.google.com/citations?user=lQsMoJsAAAAJ
- GitHub profile: https://github.com/tulvgengenr
- Paper titles and full author names: arXiv abstract pages linked in each publication card. Journal articles retain initials where full names are not verified.
- ECCV 2026 acceptance and release dates: official MixGRPO README.
- ICLR 2026 publication: Google Scholar and the pinned UniF²ace GitHub repository.
- HunyuanImage release date: the official HunyuanImage 3.0 README.

The Chinese and English Scholar entries for the cross-cluster data migration article are merged into a single publication. Citation counts are linked to Scholar instead of stored as a fixed snapshot.

The portrait is the original JPEG provided by Junzhe Li, preserved without resizing or recompression. MixGRPO, UniF²ace, and HunyuanImage figures come from their linked official project pages and repositories. The mountain image and cursor assets come from the homepage template. These assets remain subject to their original owners' rights.
