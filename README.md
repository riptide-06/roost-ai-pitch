# Roost.AI — Hackathon presentation site

A single-page scroll site for **Roost.AI**, the offline Android budgeting app where a sleeping
dragon (SnapDragon) lives on a hoard of coins and grows when you make smart financial decisions.

Built at the **Google AI Edge × Qualcomm Developer Hackathon** (April 30 – May 1, 2026, Sunnyvale,
sponsored by Samsung Electronics).

Stack:

- Vite + React + TypeScript
- Framer Motion (state-driven animation, hover, the interactive demo)
- anime.js v4 (orchestrated load sequences and ambient loops)
- Tailwind CSS (layout utilities only — every component is hand-written)
- No component libraries. No UI kits. Hand-drawn brand language.

---

## Drop-in assets (please read before deploying)

The site is wired to use the team's two visual centerpieces. While the files are missing the
site renders soft dotted-border placeholders so the layout is preserved.

| File                  | Where it appears                                          |
| --------------------- | --------------------------------------------------------- |
| `public/dragon.png`   | The hero, the Pitch card, and the Feed-The-Dragon demo.  |
| `public/app-home.png` | The phone-frame mockup in the App Preview section.       |

Drop those two files into `public/` and refresh — no code changes required. PNG, JPG, or GIF
all work for `dragon.png`.

---

## Develop

```bash
npm install
npm run dev          # http://localhost:5173 (or next free port)
```

## Production build

```bash
npm run build        # type-checks (tsc -b) then emits dist/
npm run preview      # serves dist/ locally to sanity-check
```

The output is a fully static bundle in `dist/`. No backend, no env vars, no edge functions.

---

## Deploy

### Vercel

```bash
npm i -g vercel        # one-time
vercel                 # link / first-time setup
vercel --prod          # production deploy
```

`vercel.json` is included so Vercel knows it's a Vite SPA and rewrites unknown paths to
`index.html`.

### Netlify

Either drag-and-drop the `dist/` folder into the Netlify dashboard, or:

```bash
npm i -g netlify-cli
netlify deploy --dir=dist          # preview URL
netlify deploy --dir=dist --prod   # production URL
```

`netlify.toml` is included with the same SPA-redirect rule.

### Anywhere else

Anything that can serve static files works. Upload the contents of `dist/` to S3 + CloudFront,
GitHub Pages, Cloudflare Pages, etc. The only gotcha is the SPA redirect — direct hits to
`/concept`, `/demo`, etc. should fall through to `/index.html` (we use anchor links, so this is
mostly defensive).

---

## Project layout

```
src/
  App.tsx
  main.tsx
  styles/globals.css       palette, fonts, base reset
  sections/                one file per scroll section, in order
    Nav · Hero · Pitch · UseCases · Features ·
    Stack · AppPreview · FeedTheDragon · Team ·
    BuiltAt · FinalCTA
  components/              hand-written primitives
    Blob · PalmFrond · Sparkle · SparkleField ·
    DragonImage · PixelCoin · PillBar ·
    SoftCard · SoftButton · SectionHeader
  hooks/
    useScrollReveal.ts     anime.js-driven reveal observer
    useDragonState.ts      reducer for the Feed-The-Dragon demo
  data/                    text content lives here, not inline
public/
  dragon.png      ← drop in
  app-home.png    ← drop in
  favicon.svg
```

---

## Animation responsibilities

**anime.js** handles ambient and load-time motion: the ROOST.AI letter stagger reveal, floating
"z z z" loop, sparkle drifts, scroll-triggered reveals, and the gold-glow ambient pulse.

**Framer Motion** handles state-driven and interactive motion: the dragon's breathing bob, card
hover lifts, the App Preview tilt-on-scroll, button hover/tap micro-interactions, and **all** of
the Feed-The-Dragon demo (coin springs, bar animations, level pulse, frame shake on bad
spending, sparkle bursts, thought bubble transitions).

The two libraries do not touch the same elements.

---

## Brand notes (in case you fork it)

- Palette is defined as CSS custom properties in `src/styles/globals.css`. Tailwind is wired
  to consume them via `tailwind.config.js`.
- Display font is **Archivo Black** (with **Bricolage Grotesque** as a fallback).
- Body is **Manrope**.
- No dark mode. No bright saturated color. Everything muted, warm, earthy.
- No pixel/mono/futuristic fonts anywhere.

---

## Credits

By Adhya Maddukuri · Deepak Karani · Sai Pisupati · Tarun Nagaraju.

Source: <https://github.com/saipisupati/googlequalcomm/tree/dragonbudget>
