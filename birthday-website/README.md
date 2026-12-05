# Ishuu's Birthday Website 🌻

A static site. No Node, no backend. Works on GitHub Pages.

## 1. Edit everything in `config.js`
Open `config.js` in any text editor (or GitHub's pencil icon). Change names, birthday (`MM-DD`), `togetherSince` (`YYYY-MM-DD`), cities, distance, every message, both letters, photo captions and the music file name. Save, refresh, done.

## 2. Add your photos
1. Copy photos into `assets/images/photos/` (JPG, ideally under 500 KB each; resize on your phone first).
2. In `config.js`, edit the `photos` list: one line per photo `{ src: "assets/images/photos/yourfile.jpg", caption: "Your caption" }`.
3. Add a line to add a photo, delete a line to remove one, change `src` to replace one. Until a file exists, a sunflower placeholder shows.
File names are case-sensitive on GitHub: `Photo1.JPG` is not `photo1.jpg`.

## 3. Add the music
Put an MP3 at `assets/music/birthday-song.mp3` (or use another name and update `music` in `config.js`). Music starts only after she taps "Open Your Birthday Surprise"; the ♪ button top right pauses it. Keep the file under about 10 MB.

## 4. Upload to GitHub
1. Sign in at github.com, click **New repository**, name it e.g. `ishuu-birthday`, set it **Public**, click **Create**.
2. Click **uploading an existing file**, drag in the contents of the `birthday-website` folder (so `index.html` is at the top level, with `css`, `js`, `assets`), then **Commit changes**.

## 5. Turn on GitHub Pages
Repository **Settings → Pages → Build and deployment**: Source = **Deploy from a branch**, Branch = **main**, folder **/ (root)**, **Save**. Wait 1-2 minutes.

## 6. Your link
`https://YOUR-GITHUB-USERNAME.github.io/ishuu-birthday/`

Open it on your phone first and tap everything. Hint: when she has scrolled through all six sections, a small surprise appears.
