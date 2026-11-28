# Majed Jumaa Cleaning Services

Static, mobile-first website for Majed Jumaa Cleaning Services (Al Barsha, Dubai).
Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Structure

```
index.html          page markup
css/style.css       all styles (loader, layout, mobile, brand accents)
js/preload.js       adds loader classes before first paint
js/loader.js        splash screen logic
js/main.js          animations, gallery slideshow, mobile menu, WhatsApp quote link
images/             logo, icons, hero photo, service photos, gallery photos
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

## Deploy on GitHub Pages

1. Create a new repo and push the contents of this folder (keep `index.html` at the repo root).
2. Repo **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
4. The site goes live at `https://<username>.github.io/<repo>/` after a minute or two.

All paths are relative, so it works under a repo sub-path or a custom domain.

## Editing

- Swap a photo: replace the file in `images/` keeping the same name.
- Service photos are set in the `MEDIA` object at the top of `js/main.js`.
- Hero video (optional): set `MEDIA.heroVideo` in `js/main.js` to a hosted muted MP4 URL.
- Phone and WhatsApp number (+971 52 968 7458) appear in `index.html` and `js/main.js`.
- Fonts (Cormorant Garamond, Jost) load from Google Fonts, so the first load needs internet.
