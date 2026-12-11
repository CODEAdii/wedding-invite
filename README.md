# Aditya Maurya & Komal Sharma — Digital Wedding Invitation

An Indian wedding invitation built around **four celebrations**: Mehndi, Sangeet, Haldi and
Shaadi. A wax-sealed envelope opens onto a warm ivory hub; each celebration has its own
colour-coded card, and tapping one opens a full-screen themed world:

| Celebration | Look |
| --- | --- |
| Haldi | Marigold yellow and ivory |
| Mehndi | Deep emerald green and henna |
| Sangeet | Royal indigo, wine and gold |
| Shaadi | Maroon, beige and gold |

Built with **React + Vite** (UI only — no backend).

## Run it

```bash
pnpm install
pnpm dev         # http://localhost:5173
pnpm build       # production build into dist/
pnpm preview     # preview the production build
```

> Uses **pnpm** (declared in `package.json` → `packageManager`). If `pnpm` is missing:
> `npm install -g pnpm`. npm/yarn also work, but the lockfile is `pnpm-lock.yaml`.
>
> `pnpm-workspace.yaml` allows only `esbuild` to run its install script — pnpm 10+ blocks
> dependency build scripts by default, and Vite needs esbuild's binary.

## Link previews

The site ships a **1200 × 630 share image** at `public/og-image.jpg` plus full Open Graph and
Twitter metadata (`og:title`, `og:description`, `og:image`, `twitter:card`, etc.). If the names,
venue or dates change, replace that image too.

The absolute share URL is filled in automatically at build time:

- On **Vercel**, it uses `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`.
- For a **custom domain**, set `VITE_SITE_URL=https://your-domain.com` in the Vercel project
  environment variables and redeploy.
- Locally, the placeholder falls back to `http://localhost:5173`.

After changing domains, redeploy and refresh the preview cache with the
[Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or by sharing a fresh
query string of the link.

## Your photos

Drop photos into **`src/assets/photos/`** — the **Our moments** section picks them up
automatically, no code changes needed.

- Formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif` (lowercase names recommended)
- Order: sorted by file name, so use `01.jpg`, `02.jpg`, `03.jpg` …
- Recommended: portrait or square, ~1200 px wide, under ~500 KB each
- The gallery crops to a 4:5 portrait frame, so keep faces centred
- The section stays hidden while the folder is empty

A full guide lives in `src/assets/photos/README.md`.

## The experience

| Section | Notes |
| --- | --- |
| Envelope | Sealed with a wax seal; tap it to break the seal, open the flap in 3D and lift the card out |
| Hub | Aditya Maurya & Komal Sharma with groom/bride roles, the wedding date, a couple illustration in a gold arch, a warm welcome letter with an at-a-glance panel, and the four celebration cards |
| Celebrations | Mehndi (green), Sangeet (royal), Haldi (yellow) and Shaadi (maroon & beige), each opening into its own full-screen, swipeable card |
| Celebration deck | Each celebration opens into a full-screen, swipeable card with its Hindi + English name, tagline, date, time, venue, dress code palette, a note, calendar download and directions |
| The countdown | The final card in the deck: live countdown to the 22 Feb 2027 muhurat, wedding-day details, `.ics` download and directions |
| Our moments | A photo gallery fed by `src/assets/photos/` (hidden until photos are added) |

Navigation: tap a celebration card to expand it into a full-screen deck. Swipe left/right (or use
the arrows on desktop) to move between the four celebrations; the fifth card is the countdown.
Scroll inside a card for all its details, or use the **Next** link at the end of the card.
Escape or “All celebrations” closes the deck and returns to the hub.

Little details: card-to-fullscreen expansion, a scroll-triggered zoom-in reveal on the celebration
cards, themed paisley, sun, peacock-feather and mandap line art, floating petals in each
celebration's colours, a progress line and swipe dots, slow shimmer on the names, staggered
text reveals, and reduced-motion support.

## Make it yours

- **Names, groom/bride roles, parents, date, venue, coordinates, hashtag** → `WEDDING` in `src/data/events.js`
- **Celebrations, times, dress codes, notes, themes** → `EVENTS` in `src/data/events.js`
- **Countdown target** → `TARGET` in `src/components/Hub.jsx`
- **Calendar entries** → `calendar` objects in `src/data/events.js`, default in `src/lib/calendar.js`
- **Map link** → `MAP_URL` in `src/lib/calendar.js`
- **Photos** → `src/assets/photos/` (see above)
- **Illustrations** → `src/components/Art.jsx` (couple) and `src/components/Motifs.jsx` (celebration motifs)
- **Colours, type and animations** → `src/styles.css` (theme variables live under “themes”)
- **Envelope** → `src/components/EnvelopeIntro.jsx`

The venue, family names and wedding timings are placeholders — swap in the real details
before sharing the link.

## Notes

- Fonts load from Google Fonts (Cormorant Garamond, Marcellus, Great Vibes, Jost, Tiro Devanagari).
- The hub scrolls naturally; the celebration deck is a full-screen, swipeable layer, and each card scrolls vertically when its content is taller than the screen.
- Fully keyboard accessible: the envelope opens with Enter/Space, deck cards switch with ← / →,
  and Escape returns to the hub.
- Animations respect `prefers-reduced-motion`.
