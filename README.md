# Hajmola Birthday Adventure

A single-page birthday game (HTML + CSS + JavaScript, no frameworks, no backend):
landing page -> Hajmola gift reveal -> tear the packet -> 5 memory tablets -> "Who is this?" photo challenge (your 12 photos, asked in a fixed order) -> final gift reveal -> replay.

## Run it on your computer
1. Open the folder in VS Code (File > Open Folder, pick the folder that contains `index.html`).
2. Install the **Live Server** extension, then right-click `index.html` > **Open with Live Server**.
3. Use Ctrl+Shift+R after changing files. Press F12 > Console to see messages such as `[MISSING ASSET] ...`.

## Where to put your 19 photographs
Everything works now with placeholder pictures. Copy your real photos over the placeholders - **same file names**, or change the names in `js/config.js`.

| # | What | Put it here |
|---|---|---|
| 1 | Her photo (landing page background) | `assets/landing/landing-photo.jpg` |
| 2 | The real Hajmola packet (PNG with transparent background looks best) | `assets/hajmola/hajmola-packet.png` |
| 3-6 | Four memory photos | `assets/memories/memory1.jpg` ... `memory4.jpg` |
| 7-18 | Twelve guessing photos - **already cropped by you** | `assets/challenge/photo01.jpg` ... `photo12.jpg` |
| 19 | The real gift photo | `assets/final-gift/final-gift.jpg` |

Tips: keep photos around 1200-1600 px wide (under about 500 KB) so they load quickly. Use lowercase names ending in `.jpg`. The website only loads the final gift photo at the very end.

## The only file you need to edit: `js/config.js`
- `herName` - her name for "HAPPY BIRTHDAY, ...!".
- `memories` - four photos, each with its own caption (photo 1 always shows caption 1, and so on).
- `finalMessage` - the text under the final gift (`\n` makes a new line).
- `challenge` - one line per guessing photo, **in the order they are asked** (top line = question 1). `name` is the correct answer.
  Optional: `options: ["A", "B", "C", "D"]` to choose the four answers yourself (must include the correct name). Without it, three wrong answers are picked from the other names, so give every photo a different name.
- `shuffleOptions` - `true` shuffles the four answers each time, `false` keeps exactly your order (only when you wrote `options`).
- `audio` - the file names of the music and sound effects.

## Sounds and music
The 14 files in `audio/` are small synthetic placeholders. Replace any of them with your own sounds (WAV or MP3) using the same file name, or change the name in `config.js`. Music starts only after her first tap. The buttons at the bottom right switch music and sound effects on or off and change the volume. If a sound file is missing the website simply stays quiet.

## Publish on GitHub Pages
1. Create a **Public** repository and upload everything inside this folder (so `index.html` is at the top level).
2. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
3. Your link is `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`. Make a QR code from it.
GitHub Pages is public: anyone with the link can see the site and all its photos, including the final gift photo file. Share the link only at the right moment.

## Files
`index.html` (all six screens) - `css/style.css`, `css/animations.css` - `js/config.js` (your settings) - `js/main.js` (screens, landing, Hajmola reveal, finale, replay) - `js/memories.js` (packet tearing, tablets) - `js/challenge.js` (photo game) - `js/audio.js` (sound).
