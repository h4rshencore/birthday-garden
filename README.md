# Birthday Garden ♡
Mobile-first, scrapbook-style birthday site. React + Vite, plain CSS animations and SVG art, no backend.

## Run it
1. Install Node.js 18+ (nodejs.org).
2. In this folder: `npm install` then `npm run dev`.
3. Open the printed URL. To preview on your phone, use the "Network" URL (same Wi-Fi).

## Make it hers: everything is in `src/config.js`
Name/nickname, birthday date, flower + teddy notes, gift/secret notes, love letter, final message, music path, photo captions, videos.
Replace every `HER_NAME`, `YOUR_NAME` and `WRITE_…` placeholder before sharing.

## Photos, videos, music
- Photos → `public/assets/memories/` (JPG/WebP, resize to ~1200px wide first)
- Videos → `public/assets/videos/` (MP4/H.264, ideally under ~15 MB each)
- Music → `public/assets/music/song.mp3` (she taps ♪; it never autoplays)
- Then list them in `memories` / `videos` in `src/config.js`. Add, remove or reorder lines freely; the layout adapts. A missing file shows a cute “goes here” placeholder instead of breaking.

## Share the link
`npm run build` makes a `dist/` folder. Drag it onto Netlify Drop (app.netlify.com/drop), or push the project to GitHub and import it in Vercel / Cloudflare Pages. Send her the link ♡

## Swap the art
Flower and teddy cut-outs are transparent WebP files in `public/assets/flowers` and `public/assets/teddies`, stickers in `public/assets/stickers`. Replace a file (keep its name) or edit the `garden`, `teddies` and `stickers` lists in `src/config.js`. Sticker placement is the `D` object at the top of `src/App.jsx`.

## Hidden surprises (11)
Every flower, any teddy, the gift box, a tiny star in the garden, and the envelope. Find them all for your secret message.
