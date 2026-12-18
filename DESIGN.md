# Design direction

Decided before the build and kept to. Tokens live in `src/styles/tokens.css` (theme) and the `:root` block at the top of `src/styles/site.css` (site-specific). Components use only these tokens.

## Tone

**Utilitarian, warm.** A pharmacy label and a pill organiser, not a SaaS landing page. Exact and plain: every claim is a plain fact about the owner's experience or how the work is done. No employer or product names and no figures from employers' apps (the owner's legal request). Calm paper, one green that does every signal, pale tinted "plastic" trays for grouping.

Why: the main visitor is a Vietnamese shop or spa owner opening a link from Facebook on a phone. They need to trust a stranger with money. Plain labels with true facts read as honest; gradients and glass read as an agency selling hype.

## Real-world references

1. **Pill organisers** (the seven translucent tinted compartments): the services section is an organiser with the strongest compartment (fixing crashing apps) largest. The plastic tints live only here. The process is a plain ruled list on paper, and the demo trays share one neutral well tint (`--color-well`).
2. **Pharmacy dispensing labels**: white grained labels with a dashed tear line and a rotated double-ring stamp carry two plain facts in the hero (8+ years building apps since 2017, sales chatbot from 5 triệu). They sit in a column beside the phone, never over it; on phones they form a row of two under the buttons. The figures appear only in the hero.

Built from the Hallmark **Dose** theme (dealt 1 of 3), with fonts swapped for Vietnamese coverage.

## Anchor colour

Pharmacy green `oklch(50% 0.13 160)` (`--color-accent`), deep `oklch(42% 0.11 162)`, mint `oklch(88% 0.08 160)` for checked and selected states. Paper `oklch(97.6% 0.011 88)`, green-black ink `oklch(21% 0.025 170)`. Plastic tints `--p-mon` to `--p-sun` are used only in the services organiser; they group and never signal a state.

Not used: purple-to-blue gradients, glassmorphism, blurred blobs, framework default blues or Material purple, red for any state.

## Type

- **Be Vietnam Pro** (designed for Vietnamese) for display (700) and body (400, 500). Self-hosted through Fontsource, so no Google request and no accidental system fallback. Stacked marks (ệ, ở, ữ, ẩ) need more leading than Latin: under `:lang(vi)`, h1, h2 and statements use line-height 1.2 and h3, figures and prices 1.3, so a mark never touches the line above. Proof in `docs/screenshots/fixes/before-2-*` and `after-2-*`.
- **DM Mono** (400) only for clock times and dates made of digits (09:41, 14:00, 04.2026). Never for Vietnamese words: its subset has no Vietnamese glyphs.
- Three weights on the page: 400, 500, 700. Labels and tags are sentence case, never tracked capitals.

## Spacing, radii, shadow

- Spacing scale: 2, 4, 8, 12, 16, 24, 40, 64, 96, 144 px (`--space-3xs` to `--space-4xl`). Section rhythm 120, 144, 176 px on desktop, smaller on phones.
- Radii: 10px controls (`--radius-input`), 14px surfaces (`--radius-card`), 28px phone screens (`--radius-phone`), pills for tags.
- One lift shadow (`--shadow-lift`) for white surfaces on plastic; moulded buttons sink 3px on press.
- Grid: one container (1440px cap, 64px gutters, 24px tablet, 16px phone), twelve columns, `minmax(0, 1fr)` tracks.

## Motion and states

- Only `transform`, `opacity`, colour and shadow transitions; never `transition: all`.
- Every link and button has hover, pressed (`:active`) and `:focus-visible` states. Touch targets 44px or more.
- `prefers-reduced-motion` removes the button press travel and the phone dock slide.
- The page works without JavaScript: FAQ uses `<details>`, the mobile menu is a `<details>` disclosure, the phone dock shows by default.
- Empty and pending states: a contact channel without a value is hidden, and the build fails if a shown one still says TODO. Demos show real screenshots of the sample products and no link until a public demo exists. Work not built yet is one plain line, not a card.
- The phone dock appears once the hero buttons scroll away and hides while the contact buttons are on screen.

## Hallmark run

- Shape: Narrative Workflow (swapped from the draw's Marquee Hero, which hides the offer below the fold). Hero: Stage. Nav: banner over a sticky bar. Footer: statement.
- Waiver: 47b (phone and browser frames around real screenshots of the sample products).
- Demo screens: one row per demo, every frame the same height (`--shot-h`), captions in shop-owner words. On narrow screens the row scrolls sideways (focusable region, scroll snap) so the page stays short.
- No photo: the "why me" band uses a name card (name, role, three facts). An optional portrait can be added via `ownerPhoto` in `src/config/contact.ts`.
- Dismissed with reasons in the stamp at the top of `src/styles/site.css`.
