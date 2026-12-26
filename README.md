# Pearl Pilates & Wellness: demo website

One-page design concept by Magdio for Pearl Pilates & Wellness, Rajouri Garden, New Delhi.
Not yet the official website. The page is set to `noindex` while `isDemo` is true in `src/content.ts`.

## Run

```bash
npm install
npm run dev      # local preview
npm run build    # production build into dist/ (prerendered HTML)
```

## Where things live

- `src/content.ts`: every word, link and fact. Unknowns stay `null` and their elements do not render.
- `src/styles/tokens.css`: colours and type.
- `public/media/`: site media. `media/` keeps the numbered originals. The REFERENCE-ONLY file is never published.
- `CLAUDE.md`: the full brief.

## Deploy (Cloudflare Pages)

Build command `npm run build`, output folder `dist`.
