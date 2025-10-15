# Deezer Mini Player

A small single-page music search application that uses the **Deezer public API** (via JSONP) to search tracks and preview 30-second samples.

## Features
- Search for tracks, artists or albums.
- Display results as responsive cards with artwork, title, artist, album and a play preview button.
- Play 30-second previews using the HTML5 audio element.
- Mobile-friendly responsive layout.
- No build tools required — just static files (HTML/CSS/JS).

## Tech stack
- HTML, CSS, JavaScript (vanilla)
- Deezer public API (JSONP)
- Hosted on GitHub Pages

## Live demo
After you push to GitHub Pages, your site will be available at:
`https://<your-github-username>.github.io/<repo-name>/`

## How to use locally
1. Clone the repository:
```bash
git clone https://github.com/<your-username>/<repo-name>.git
cd <repo-name>
```

2. Open `index.html` in your browser (double-click or use a simple static server like `python -m http.server 8000`).

3. Search for a track or artist in the search box. Click the Play button to hear a 30-second preview.

## Notes on Deezer API & CORS
This app uses Deezer's JSONP support (`&output=jsonp`) to avoid CORS issues when calling `api.deezer.com`. JSONP is done by inserting a `<script>` tag with a callback. If you want to call Deezer directly with `fetch`, you'll need a server-side proxy.

## Deployment to GitHub Pages
1. Create a new GitHub repository (public) and push the files.
2. In your repo settings -> Pages, choose the `main` branch and `/ (root)` as the folder (or `gh-pages` branch).
3. Wait a minute and visit `https://<your-username>.github.io/<repo-name>/`.

## License
MIT
