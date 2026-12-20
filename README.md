# limen.log image gallery

Minimal responsive image accordion for embedding in Canva or other website builders.

## Add images
Put image files in `images/` (or its subfolders). Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`. The GitHub Pages workflow discovers images on each deployment and creates `gallery-images.json` automatically. Do not edit that generated file manually.

## Publish with GitHub Pages
1. Repository Settings → Pages → Source: **GitHub Actions**.
2. Push changes to `main` or run the workflow manually from Actions.
3. The gallery is published at `https://buoya42.github.io/limen.log/` once deployment succeeds.

## Controls
- Click/tap a panel once to expand it.
- Click/tap the expanded panel again to open fullscreen.
- Fullscreen supports previous/next arrows, keyboard arrow keys, and Escape to close.

The gallery has no heading or image captions. Its background is transparent when embedded and black when opened standalone.
