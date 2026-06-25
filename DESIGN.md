# DESIGN.md — 顯藝科技 ShinyLogic · v4「顯藝光室 / Liquid Glass」

> **Single source of truth** for the ShinyLogic website revamp (`shiny2`).
> Every build / review / QA agent MUST read this file before touching markup, style, motion, or copy.
> In QA mode, flag any code that contradicts this file. Do not deviate without explicit user approval.
>
> This file **supersedes** the previous "Lithographic Precision" design on every *visual and motion*
> question, and **inherits unchanged** the product contracts: brand positioning, voice, content/data,
> the trilingual i18n system, the accessibility bar, the 7‑page site map, and the source‑facts appendix
> (§9, §12). Read §9 (Preservation Contract) before editing anything that is not pure CSS/aesthetic.
>
> _Provenance: synthesized by Fusion (Deep · stack, slug `opus4.8-go6`) from 7 independent panelists —
> Opus 4.8, DeepSeek V4 Pro, Qwen3.7 Max, MiMo V2.5 Pro, MiniMax M3, Kimi K2.7 Code, GLM‑5.2. All
> contrast values in §2/§11/§14 were independently re‑computed and confirmed by the judge._

---

## Table of Contents
1. [Aesthetic Identity & Principles](#1-aesthetic-identity--principles)
2. [Color System & Mesh Background](#2-color-system--mesh-background)
3. [Typography](#3-typography)
4. [Spacing · Radius · Elevation · Blur · Hairlines](#4-spacing--radius--elevation--blur--hairlines)
5. [Motion](#5-motion)
6. [Component Specifications](#6-component-specifications)
7. [Signature Motifs](#7-signature-motifs)
8. [Page‑by‑Page Revamp Plan](#8-page-by-page-revamp-plan)
9. [Preservation Contract](#9-preservation-contract)
10. [Implementation & Migration](#10-implementation--migration)
11. [Risks & Mitigations](#11-risks--mitigations)
12. [Source‑Facts Appendix (inherited)](#12-source-facts-appendix-inherited)
13. [CSS Token Quick‑Reference](#13-css-token-quick-reference)
14. [WCAG Contrast Matrix (measured)](#14-wcag-contrast-matrix-measured)
15. [QA Gate Checklist](#15-qa-gate-checklist)

---

## 1. Aesthetic Identity & Principles

### Name

**顯藝光室 · Liquid Glass (v4)** — a light, glassmorphic identity in the Apple‑2025 lineage, purpose‑built
for a semiconductor IT/OT integrator.

- **光室 ("the clear room")** is the brand‑poetic name and the credibility hook: the same cleanroom that
  v3 lit in instrument‑darkness, now seen under daylight calibration. It is also the anti‑generic argument —
  the site is not "frosted glass," it is *a cleanroom rendered in light*.
- **Liquid Glass** is the *technique* name the user selected in the brainstorm; keep it for continuity in
  conversation and the `og`/changelog. In code and prose, lead with 光室 where a single name is needed.

### Design principles (5)

1. **Glass is engineered, not decorative.** Every translucent surface is a *literal* layer of the
   six‑layer architecture made visible — precision‑stacked with a hairline white stroke, an inner top
   highlight, a controlled shadow, and a gradient rim. Glass reads as "engineered glass" the way
   lithography reads as "engineered light." No fluffy blur over a candy gradient.
2. **Numbers lead; voice is restrained.** Type hierarchy privileges concrete data (248, 99.9%, 6 層,
   GB300 ×3). Adjectives do no work. No exclamation marks, no emoji, no "powerful / next‑gen / AI‑driven."
   Tabular numerals everywhere a number is the subject, so figures read as measurement.
3. **One accent, one motif, used sparingly.** A single cool‑blue accent (`--cool` family) and a single
   recurring graphic signature (the wafer / six‑layer / concentric‑hairline), each in one hairline style.
   No second hue, no warm tones, no 3D blobs, no rainbow gradients.
4. **Precision in the details.** Hairline borders, optical centering, consistent radii, pixel alignment.
   The site should feel fabricated with the rigor of a 300 mm wafer.
5. **Accessibility & trilingual integrity by construction.** AA contrast is *designed in* (see §2/§11/§14),
   reduced‑motion is co‑equal, and every layout works in 繁體中文 / English / 简体中文 at any text length.

### The shift: dark → light glass

v3 ("Lithographic Precision": graphite `#07090C` + phosphor cyan `#67E8F9`, blueprint grid, reticle ticks,
rotating wafer, grain) communicated engineering seriousness through **density and darkness**. It earned
credibility but read as narrow and intense — right for a 1:1 buyer meeting, less right as a first
impression for a CFO/COO on a bright screen in daylight. **v4 keeps the seriousness and changes the
lever:** from *dark precision* to *bright transparency*. Credibility is now carried by **how the glass is
built** — a literal six‑layer stack, hairline math, numerical discipline, the wafer line motif — not by
contrast and shadow. Light backgrounds also *are* the semiconductor cue: fab cleanrooms are overwhelmingly
white / grey / steel‑blue.

### What v4 is explicitly NOT (anti‑slop guarantee)

- **Not generic glassmorphism.** No purple/cyan gradient blobs, no `blur(40px)` over solid magenta, no
  floating translucent cards on flat white. The mesh is a *specific* desaturated very‑light blue + neutral
  field reading as "overcast light through frosted glass," not a 2023 Dribbble hero.
- **Not a SaaS template.** No centered headline + two buttons + three customer logos + testimonials. The
  hero carries the **six‑layer stack visual** as a peer to the headline, not a right‑rail ornament.
- **Not a light‑mode clone of v3.** The reticle ticks, blueprint micro‑grid, grain, and phosphor accents
  are *removed*, not inverted. v4's vocabulary is hairline strokes, inner top‑highlight, gradient borders
  via mask, and a soft mesh.

---

## 2. Color System & Mesh Background

All values are CSS custom properties on `:root` in `styles.css`. **v4 is a single light theme** — dark mode
is deliberately dropped (§2.5).

> **Contrast law (measured, §14):** the mockup's raw `--cool #3b82c4` and `--ink-mute #6b7d92` **fail WCAG
> AA at body size on glass** (3.58:1 and 3.73:1). They are demoted to *large‑text / label / fill* roles.
> For body‑size text and links use the AA‑safe tokens `--cool-ink #2b6aa2` (5.03:1), `--cool-deep #1d4f7c`
> (7.53:1), and `--ink-mute-aa #55677c` (5.13:1). These were verified by composite math over the
> worst‑case mesh region.

### 2.1 Ink (text + structural darks)

```css
--ink:         #0a1420;   /* primary text + darkest hairlines — 16.3:1 on glass */
--ink-soft:    #3d4f63;   /* body text — 7.4:1 on glass, AA */
--ink-mute:    #6b7d92;   /* LABELS ONLY (kicker subtext, units) — large/decorative, NOT body */
--ink-mute-aa: #55677c;   /* secondary text that must be read at body size — 5.1:1 on glass, AA */
```
**Rule:** body copy = `--ink`/`--ink-soft`. Use `--ink-mute` only for large or non‑essential labels;
the moment a sentence must be read at <18.66 px, use `--ink-mute-aa`.

### 2.2 Cool (the single accent)

```css
--cool:      #3b82c4;   /* accent for FILLS, icon plates, large display, focus — NOT body text on glass */
--cool-ink:  #2b6aa2;   /* AA body-size links / emphasis on glass — 5.0:1 */
--cool-deep: #1d4f7c;   /* gradient dark stop, max-contrast emphasis, links on bare mesh — 7.5:1 */
--cool-soft: #79a8d8;   /* soft fills, tag backgrounds, focus halo — NEVER text */
--cool-mist: rgba(123,168,216,.18);  /* soft fills inside cards (icon plates, selected) */
```
**Gradient emphasis** (hero `h1 .em`, sparing section emphasis):
```css
/* DISPLAY text ≥ ~24px (AA-large 3:1): full vibrancy */
background: linear-gradient(120deg, #1d4f7c 0%, #3b82c4 100%);
/* BODY-size text < 24px (AA 4.5:1): cap the light stop at --cool-ink */
background: linear-gradient(120deg, #1d4f7c 0%, #2b6aa2 100%);
-webkit-background-clip: text; background-clip: text; color: transparent;
```
Always provide a solid fallback color (`#2b6aa2`) for `@supports not (background-clip: text)`.
**Cool is the only chromatic accent.** No `--gold`/`--good` from v3. Reds appear **only** in form errors.

### 2.3 Surfaces — the glass system

```css
--bg-page:       #f4f6f9;                  /* root page base */
--glass:         rgba(255,255,255,.62);    /* standard glass panel/nav/strip */
--glass-strong:  rgba(255,255,255,.78);    /* elevated card (the stack card), text-heavy panels */
--glass-inner:   rgba(255,255,255,.46);    /* nested element inside glass (layer row) */
--glass-stroke:  rgba(255,255,255,.70);    /* 1px white edge */
--glass-inner-stroke: rgba(255,255,255,.60);
--glass-ring-cool:    rgba(123,168,216,.18); /* 1px cool shadow ring on elevated cards */
--bg-kicker:     rgba(255,255,255,.55);    /* kicker pill background */
--bg-button-dark: linear-gradient(180deg, #16273a 0%, #0a1420 100%); /* primary button */
```
**Text‑on‑glass rule (load‑bearing):** body text never sits on `--glass` *near the bright mesh glow*
without protection. Text‑heavy panels use `--glass-strong` (.78) — its interior composites to ~.92 white,
so all enclosed text effectively sits on white and passes AA. Reserve `--glass` (.62) for visual cards
(stack card, stat strip, nav) where text is display/label sized. See §11.1.

### 2.4 Status / form / selection

```css
--status-live:  #10b981;   /* "FAB300 運行中" dot ONLY (the brand uses --cool elsewhere) */
--form-error:   #c43b3b;   /* the single permitted red — form-error states only */
--focus-ring:   #2b6aa2;   /* :focus-visible outline (AA-contrast variant) */
--focus-halo:   rgba(59,130,196,.32);
--hair:         rgba(10,20,32,.08);   /* default 1px hairline / divider */
--hair-strong:  rgba(10,20,32,.14);   /* table borders, emphasis dividers */
--hair-cool:    rgba(123,168,216,.22);/* active/selected hairline */
::selection { background:#2b6aa2; color:#fff; }
```

### 2.5 Mesh background recipe (page‑level surface, not a component)

Three layers, painted on **two fixed pseudo‑elements** behind all content (`z-index:0`,
`pointer-events:none`). **Critical:** the heavy `filter: blur()` lives on these *two* fixed elements only —
never on every glass panel (that is the difference between 60 fps and scroll jank).

```css
body { background:#f4f6f9; position:relative; }
.mesh { position:fixed; inset:0; z-index:0; pointer-events:none; }
.mesh::before {                 /* two soft blurred blobs — atmospheric depth, asymmetric */
  content:""; position:absolute; inset:0;
  background:
    radial-gradient(60% 55% at 88% 12%, rgba(123,168,216,.34) 0%, rgba(123,168,216,0) 70%),
    radial-gradient(62% 60% at 12% 82%, rgba(206,214,224,.60) 0%, rgba(206,214,224,0) 70%);
  filter: blur(70px);
}
.mesh::after {                  /* central white glow — the "lift" toward the hero */
  content:""; position:absolute; left:50%; top:34%; width:46%; height:42%;
  transform:translate(-50%,-50%);
  background: radial-gradient(circle at 50% 50%, rgba(255,255,255,.85) 0%, rgba(255,255,255,0) 68%);
  filter: blur(50px);
}
```
The blobs are **not** centered and use **no warm tones** (no yellow/pink/magenta) — this asymmetric,
desaturated, overhead‑light composition is what reads as "cleanroom morning," not "AI hero." Every content
surface sets `position:relative; z-index:1+`. If `filter: blur` is unsupported the mesh simply disappears
and content shows on `#f4f6f9` (graceful).

### 2.6 Dark mode — deliberately dropped

v3 shipped a light/dark toggle. **v4 ships light only.** Rationale (unanimous across the panel):
1. The brand identity is now carried by *lightness* (transparency, lift, the white glow). A dark mode would
   be a *different design system*, not a token flip — dark glass over a dark mesh fails AA for body text.
2. Operational cost: one less token set to keep in sync, one less toggle to QA, one less
   `prefers-color-scheme` branch in `script.js`, one less i18n string group, a cleaner print path.
3. Accessibility comfort is still served: a `prefers-color-scheme: dark` request maps to a **reduce‑
   brightness** path (dim the page base to `#e8ecf2`, lower mesh opacity ~30%) — it does **not** invert
   glass to dark. A `prefers-contrast: more` / `forced-colors` path swaps glass for opaque white.

```css
@media (prefers-color-scheme: dark) { :root { --bg-page:#e8ecf2; } .mesh{ opacity:.7; } }
@media (prefers-contrast: more) { .glass,.card,.nav,.strip { background:#fff; } }
```
If real users later demand true dark mode, treat it as a *separate* deeper/mono system — out of v4 scope.

---

## 3. Typography

### 3.1 Font stack

```css
--font-display: "Plus Jakarta Sans","PingFang TC","Noto Sans TC",system-ui,-apple-system,sans-serif;
--font-body:    "Plus Jakarta Sans","PingFang TC","Noto Sans TC",system-ui,-apple-system,sans-serif;
--font-mono:    "IBM Plex Mono","SF Mono",ui-monospace,"Noto Sans TC",monospace;
```
- **Plus Jakarta Sans** (400/500/600/700/800) — Latin display + UI. Geometric‑humanist, Apple‑2025 feel,
  strong numerals. One family for display and body keeps the system simple. *Self‑host the variable woff2
  (~120 KB) or load via Google Fonts with `display=swap` + `preconnect`.*
- **Noto Sans TC** (400/500/700) + **PingFang TC** — CJK body/headings. PingFang listed first so macOS/iOS
  render natively; Noto is the Linux/Android/Windows fallback. **Subset Noto Sans TC** to the ~800 glyphs
  actually used (~400 KB vs ~15 MB).
- **IBM Plex Mono** (400/500/600) — telemetry: kickers' numerals, unit tags, device IDs, the `L1–L6` layer
  indices, status labels. *Retained from v3 for technical‑label continuity* (4 of 7 panelists kept it);
  inherently tabular.
- **Forbidden display faces (AI slop):** Inter, Roboto, Arial, bare `system-ui` as a display face.

### 3.2 Fluid type scale (all `clamp()`, anchored 360 px → 1440 px)

| Token | Role | clamp() | Weight | LH | Tracking |
|---|---|---|---|---|---|
| `--t-hero` | home hero h1 | `clamp(2.0rem, 1.1rem + 3.9vw, 3.4rem)` | 800 | 1.10 | -0.018em |
| `--t-h1` | inner‑page h1 | `clamp(1.75rem, 1.2rem + 2.4vw, 2.5rem)` | 700 | 1.12 | -0.015em |
| `--t-h2` | section h2 | `clamp(1.5rem, 1.1rem + 1.8vw, 2.0rem)` | 700 | 1.18 | -0.010em |
| `--t-h3` | card title | `clamp(1.2rem, 1.0rem + 0.9vw, 1.4rem)` | 600 | 1.25 | -0.005em |
| `--t-stat` | stat value | `clamp(1.6rem, 1.1rem + 2.2vw, 2.2rem)` | 800 | 1.00 | -0.020em |
| `--t-stat-big` | hero/card‑foot big | `clamp(2.2rem, 1.4rem + 3.6vw, 3.4rem)` | 800 | 1.00 | -0.020em |
| `--t-lede` | section lede | `clamp(1.05rem, 0.98rem + 0.4vw, 1.20rem)` | 400 | 1.62 | 0 |
| `--t-body` | body | `1rem` (1.0625rem ≤480px) | 400 | 1.72 | 0 |
| `--t-small` | helper/disclaimer | `0.875rem` | 400 | 1.55 | 0 |
| `--t-kicker` | kicker pill | `0.6875rem` (11px) | 600 | 1.0 | 0.04em |
| `--t-mono-tag` | mono tag / unit / live | `0.625rem` (10px) | 600 | 1.0 | 0.10–0.12em UPPER |
| `--t-cap` | caption / footnote | `0.625rem` (10px) | 500 | 1.4 | 0.02em |

**Weights:** 800 hero/stat/EN wordmark · 700 section headings/nav‑active · 600 subheads/card titles/buttons/
kickers · 500 nav items/sublabels · 400 body. **Weights 200–300 are not used** (insufficient contrast on
glass). **CJK:** `letter-spacing:0` (CJK gains nothing from Latin tracking); body CJK line‑height may run
+0.03–0.15 vs Latin if QA finds it tight.

### 3.3 Tabular numerals (mandatory where a number is the subject)

```css
.num,.stat .v,.card-foot .big,.layer .n,.metric__num { font-variant-numeric:tabular-nums; font-feature-settings:"tnum" 1,"lnum" 1; }
```
Apply to stat values, currency, layer indices, foot values. **Do not** apply to prose that incidentally
contains digits (years like 2026 stay proportional).

---

## 4. Spacing · Radius · Elevation · Blur · Hairlines

### 4.1 Spacing scale (8 px base)
```css
--s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px;
--s-6:32px; --s-7:48px; --s-8:64px; --s-9:96px; --s-10:128px;
```
Section vertical padding `clamp(72px, 9vw, 128px)`. Hero `clamp(32px,6vw,56px)` top / `clamp(24px,4vw,32px)`
bottom. Horizontal page gutter `clamp(20px, 5vw, 64px)`. Content max‑width `1200px` (`.wrap`).

### 4.2 Radius scale
```css
--r-1:6px;  /* tag/chip */     --r-2:9px;   /* nav CTA */    --r-3:11px;  /* default button */
--r-4:13px; /* large button, generic card */   --r-5:18px;  /* nav pill, stat strip */
--r-6:24px; /* stack card, hero glass */        --r-full:999px; /* pills, kicker, dot */
```
Rule: outer radius ≥ inner radius (a button on a card uses ~`r-card − 4px`). No 0‑radius glass — the
squared‑off look was a v3 thing; minimum `--r-5` on glass surfaces.

### 4.3 Elevation / shadow scale (every glass shadow carries an inner top highlight)
```css
--shadow-e1: 0 1px 0 rgba(255,255,255,.7) inset,                     /* nav pill, stat strip, kicker */
             0 8px 26px -16px rgba(10,20,32,.35);
--shadow-e2: 0 1px 0 rgba(255,255,255,.8) inset,                     /* generic glass card/panel */
             0 0 0 1px rgba(123,168,216,.12),
             0 20px 40px -22px rgba(13,33,58,.45);
--shadow-e3: 0 1px 0 rgba(255,255,255,.8) inset,                     /* stack card, hero visual, contact CTA */
             0 0 0 1px rgba(123,168,216,.18),
             0 30px 60px -28px rgba(13,33,58,.5),
             0 12px 26px -18px rgba(13,33,58,.4);
--shadow-button: 0 1px 0 rgba(255,255,255,.18) inset, 0 6px 16px -8px rgba(10,20,32,.55);
```
**Rim‑light gradient border** (`.rim`, used on e3 + nav‑hover): a 1 px cool‑tinted light line on the
top‑left fading to nothing — the "edge of frosted glass."
```css
.rim{position:relative;}
.rim::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(130deg,rgba(123,168,216,.5) 0%,rgba(255,255,255,0) 36%);
  -webkit-mask:linear-gradient(#000,#000) content-box,linear-gradient(#000,#000);
  -webkit-mask-composite:xor; mask-composite:exclude; padding:1px; opacity:.7;}
```

### 4.4 Blur / saturation tokens
```css
--blur-1: blur(10px) saturate(140%);   /* kicker pill */
--blur-2: blur(18px) saturate(150%);   /* nav pill, stat strip */
--blur-3: blur(20px) saturate(160%);   /* generic glass panel */
--blur-4: blur(26px) saturate(170%);   /* elevated stack card (hero only) */
```
**`@supports` fallback (progressive enhancement):**
```css
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  .glass,.card,.nav,.strip,.kicker{ background:rgba(255,255,255,.94); }
}
```
> **Performance ceiling:** at most **3 `backdrop-filter` surfaces** simultaneously visible per viewport
> (home above‑fold: nav pill + stack card + stat strip). Internal pages cap at 2. Mobile (≤560 px) drops
> the stack card's `backdrop-filter` and uses `--glass-strong` instead. Never animate `backdrop-filter`.
> Always pair glass panels with `will-change:transform; contain:layout style paint;`.

### 4.5 Hairlines
1 px `--hair` does the structural dividing work (stat‑strip cells, card separators, section rules, table
borders). `--hair-strong` for tables/emphasis. `--hair-cool` is the **only** colored hairline — reserved
for active/selected (active language, active nav tab, active phase step).

---

## 5. Motion

```css
--ease:     cubic-bezier(.2,.7,.2,1);     /* default UI motion */
--ease-out: cubic-bezier(.16,1,.3,1);     /* hero load, scroll reveal */
--ease-spring: cubic-bezier(.34,1.56,.64,1); /* button hover overshoot (optional) */
--d-fast:150ms;  --d-base:250ms;  --d-slow:450ms;
```
- **Glass card/panel hover:** `translateY(-2px)`, shadow e2→e3, hairline → `--hair-cool` (`--d-base`).
- **Nav links:** color `--ink-soft → --ink` (`--d-fast`); active page keeps a 2 px `--cool` underline.
- **Primary button:** `translateY(-1px)` hover, `translateY(1px)` active; shadow grows/shrinks.
- **Ghost button:** underline scales in from left (`--d-base`); trailing chevron nudges +2 px.
- **Scroll reveal** (reuse v3's IntersectionObserver): add `.is-in` at ≥15% visible →
  `translateY(14px) opacity 0 → 0/1`, `--d-slow` `--ease-out`. Stagger children via `--i × 60ms`, cap 8.
- **Live dot pulse:** halo `box-shadow` scale/opacity loop, 2.4 s, `--ease-out`.
- **Mesh blobs do NOT animate by default** (motion‑sickness + paint cost). Optional ≤±2% 60 s drift only
  if QA confirms no jank on a 4‑year‑old laptop.
- **Settle (one‑shot) — homepage `.stack-card` signature.** On first view of `.p-home .stack-card`, JS
  (`initSettle()`) fires a single non‑repeating 4‑keyframe sequence (定光, "light settles"):
  1. `.is-before-settle` applied (from‑state): `.layer` rows at `opacity:0; transform:translateY(9px)`;
     `.card-foot` `border-top-color:transparent`; `.rim::before` `opacity:0`; `.settle-band` `display:block`.
  2. On next animation frame, `.is-settled` replaces it, triggering four named keyframes:
     - **`settle-sweep`** — a `~18%`-height light band (`.settle-band`, peak `rgba(123,168,216,.60)`)
       translates from `−18%` to `+118%` over **1300 ms** (`--ease-out`, `transform` only).
     - **`settle-row`** — each `.layer` cascades in from `translateY(9px)+opacity:0` over **320 ms**
       with an **~85 ms stagger** per row (delays: 140 / 225 / 310 / 395 ms).
     - **`settle-foot-line`** — `.card-foot::before` (the hairline divider) scales from `scaleX(0)`
       to `scaleX(1)` in **300 ms** at `880 ms` delay.
     - **`settle-rim`** — `.rim::before` fades `opacity: 0 → .8` in **220 ms** at `1040 ms` delay.
  3. On `animationend` of `.settle-band`, JS removes `.is-settled` and `.is-before-settle`; the band
     receives `display:none` in JS. The page returns to its natural static state — no class persists.
  - **Single‑play, self‑terminating.** Fires once per load. No `infinite` loop.
  - **Transform / opacity only.** ZERO `backdrop-filter`, ZERO `filter`, ZERO paint-triggering properties.
  - **`count-up` integration:** the `.settle-count` (the `248` foot figure) is triggered by JS ~720 ms
    into the settle sequence, after all rows have cascaded in.
  - **Reduced‑motion + no‑JS:** default CSS defines the final resting frame directly — `.settle-band`
    `display:none`, `.layer` `opacity:1; transform:none`, `.card-foot` border visible, `.rim::before`
    `opacity:.7`. The from‑state classes (`.is-before-settle`, `.is-settled`) are never added; the counter
    resolves its final value via `renderCounter`. Motion users and static users see identical final output.
  - **The ONLY permitted infinite motion on the homepage** is the 2.4 s live‑dot pulse (§6.9).

**Reduced motion (co‑equal, never an afterthought):**
```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{ animation-duration:.01ms!important; animation-iteration-count:1!important;
    transition-duration:.01ms!important; scroll-behavior:auto!important; }
  .reveal,.is-in{ opacity:1!important; transform:none!important; }
  .mesh::before,.mesh::after,.live i,.glass-card:hover{ animation:none!important; transform:none!important; }
}
```
`0.01ms` (not `0s`) preserves `animationend` listeners. Count‑up counters render their final value
statically. No layout shift from any reveal (start from `opacity:0`+`transform`, never `display:none`).

---

## 6. Component Specifications

Foundation builds and styles every component below; section/page CSS only adds **scoped** rules
(`.p-<page>` body prefix or `.s-<scope>`). Foundation classes are unprefixed, in the top half of
`styles.css`. If a page needs something Foundation lacks, amend this file first, then extend Foundation —
no ad‑hoc divergent per‑page classes.

### 6.1 Glass nav pill `.nav`
Floating pill: wrapper `.nav-wrap { margin:14px clamp(12px,3.4vw,18px) 0; position:sticky; top:14px; z-index:30; }`.
```css
.nav{ display:flex; align-items:center; gap:18px; padding:9px 10px 9px 16px;
  background:var(--glass); border:1px solid var(--glass-stroke); border-radius:var(--r-5);
  backdrop-filter:var(--blur-2); -webkit-backdrop-filter:blur(18px) saturate(150%);
  box-shadow:var(--shadow-e1); contain:layout style paint; }
```
- **Brand:** `.brand` = **`logo.png` mark** (the circular iridescent emblem, `.brand__logo` 28×28,
  `border-radius:50%`; 26px ≤768px) beside the two‑line wordmark — `.en` `SHINYLOGIC` (12.5px/800,
  `--ink`, +0.06em) over `.tc` `顯藝科技` (9.5px/500, `--ink-mute`, +0.16em). The emblem's baked‑in
  wordmark is illegible at nav size, so it reads as a MARK, not a replacement for the text wordmark; the
  text spans stay. The old SVG glyph (§7.1) is **superseded for the nav** (it may remain as the favicon).
  Footer mirrors this: `.footer__logo` `logo.png` (40×40, circular) beside the footer wordmark.
- **Links:** `.nav-links` flex, gap `clamp(10px,2.4vw,17px)`, `margin-left:auto`, 12.5px/500 `--ink-soft`;
  hover `--ink`; active page `--ink` + 2 px `--cool` bottom border.
- **CTA:** `.nav-cta` = `.btn--primary` small (padding 7/13, 12px).
- **Language switcher** (§6.10) sits rightmost.
- **Scrolled state** `.nav.is-scrolled`: background → `--glass-strong`, shadow → e2.
- **Mobile ≤768px:** links + CTA hide; `.nav__burger` (`<button aria-expanded aria-controls>`) toggles a
  full‑width glass panel (`--blur-3`, `--r-5`) with links + lang switch + CTA, 44 px targets.
- **Focus:** every interactive child gets a visible 2 px `--focus-ring` outline, 3 px offset.

### 6.2 Kicker pill `.kicker`
```css
.kicker{ display:inline-flex; align-items:center; gap:7px; padding:5px 11px 5px 8px;
  font:600 var(--t-kicker)/1 var(--font-display); letter-spacing:.04em; color:var(--ink-soft);
  background:var(--bg-kicker); border:1px solid var(--hair); border-radius:var(--r-full);
  backdrop-filter:var(--blur-1); -webkit-backdrop-filter:blur(10px) saturate(140%); }
.kicker .dot{ width:6px;height:6px;border-radius:50%; background:var(--cool);
  box-shadow:0 0 0 3px rgba(59,130,196,.16); }
```
Above the hero h1 and every section h2. The dot does not animate.

### 6.3 Hero `.hero`
```css
.hero{ display:grid; grid-template-columns:1.18fr .96fr; gap:clamp(16px,3.6vw,26px);
  align-items:center; padding:clamp(32px,6vw,56px) 0 clamp(24px,4vw,32px); }
@media (max-width:768px){ .hero{ grid-template-columns:1fr; } .stack-card{ max-width:380px; margin:clamp(16px,4vw,24px) auto 0; } }
```
- **Left `.hero-copy`:** kicker → h1 (`--t-hero`/800/1.10/`--ink`, `.em` gradient span) → lede
  (`--t-lede`/400/`--ink-soft`, `max-width:36ch`) → CTA row (primary + ghost).
- **Right:** the floating glass stack card (§6.5) — a *peer* to the headline, not an ornament.
- One `<br>` allowed in the hero h1 (matches the mockup):
  `<h1>把設備數據，<br>鍛造成<span class="em">可決策的智能</span>。</h1>`

**Hero video (homepage only).** `index.html`'s `.hero-section` carries `init.mp4` as a background video
*behind* the `.wrap`. Inner pages do **not** get the video — their hero stays on the bare mesh. Markup
(first child of `.hero-section`, before `.wrap`):
```html
<div class="hero-video-wrap" aria-hidden="true">
  <video class="hero-video" autoplay muted loop playsinline preload="metadata">
    <source src="init.mp4" type="video/mp4"></video>
  <div class="hero-video-scrim"></div>
</div>
```
```css
.p-home .hero-section{ position:relative; overflow:hidden; }
.p-home .hero-video-wrap{ position:absolute; inset:0; z-index:0; }
.p-home .hero-video{ width:100%; height:100%; object-fit:cover; display:block; }
.p-home .hero-section .wrap{ position:relative; z-index:1; }   /* content above video */
/* WCAG-AA legibility scrim — hero copy is dark ink on the LEFT */
.p-home .hero-video-scrim{ position:absolute; inset:0; pointer-events:none;
  background:linear-gradient(100deg, rgba(244,246,249,.92) 0%, rgba(244,246,249,.6) 42%, rgba(244,246,249,.18) 100%); }
@media (prefers-reduced-motion:reduce){ .p-home .hero-video{ display:none; } }   /* mesh fallback */
@media (max-width:560px){ .p-home .hero-video-wrap{ display:none; } }            /* perf → mesh */
```
The `--ink`/`--ink-soft` hero copy sits over the ≥.6 scrim region (AA preserved); the right‑hand
`--glass-strong` stack card stays legible on its own. The page **must** still look right with no video —
the global mesh (§2.5, the base z‑index:0 layer) is the fallback whenever the video is hidden or fails.

### 6.4 Buttons
**Primary (dark pill):**
```css
.btn--primary{ display:inline-flex; align-items:center; gap:6px; padding:11px 19px;
  font:600 .8125rem/1 var(--font-display); letter-spacing:-.005em; color:#fff;
  background:var(--bg-button-dark); border:none; border-radius:var(--r-3);
  box-shadow:var(--shadow-button); min-height:44px;
  transition:transform var(--d-base) var(--ease), box-shadow var(--d-base) var(--ease); }
.btn--primary:hover{ transform:translateY(-1px); box-shadow:0 1px 0 rgba(255,255,255,.22) inset,0 10px 22px -8px rgba(10,20,32,.65); }
.btn--primary:active{ transform:translateY(1px); }
.btn--primary:focus-visible{ outline:2px solid var(--focus-ring); outline-offset:3px; }
```
Sizes: `--sm` (nav CTA 7/13, 12px), default, `--lg` (contact CTA 14/24, 14px). White‑on‑`#0a1420` ≈ 17:1.
**Ghost (text‑link + chevron, per mockup):**
```css
.btn--ghost{ display:inline-flex; align-items:center; gap:6px; padding:4px 0; position:relative;
  font:600 .8125rem/1 var(--font-display); color:var(--ink-soft); min-height:44px; }
.btn--ghost::after{ content:""; position:absolute; left:0;right:0;bottom:0; height:1px;
  background:var(--hair-strong); transform:scaleX(0); transform-origin:left;
  transition:transform var(--d-base) var(--ease), background-color var(--d-base) var(--ease); }
.btn--ghost:hover{ color:var(--ink); } .btn--ghost:hover::after{ transform:scaleX(1); background:var(--cool); }
.btn--ghost svg{ width:14px;height:14px; transition:transform var(--d-base) var(--ease); }
.btn--ghost:hover svg{ transform:translateX(2px); }
.btn--ghost:focus-visible{ outline:2px solid var(--focus-ring); outline-offset:3px; }
```
For inner‑page bordered ghost, add `border:1.5px solid rgba(10,20,32,.15); border-radius:var(--r-full); padding:11px 19px;`.

### 6.5 Floating glass stack card `.stack-card` — the v4 brand element
Renders the 六層技術棧 as a frosted, precision‑stacked card. Wrapper uses `.rim` (§4.3).
```css
.stack-card{ position:relative; border-radius:var(--r-6); padding:18px 18px 16px;
  background:linear-gradient(160deg, rgba(255,255,255,.78) 0%, rgba(255,255,255,.50) 100%);
  border:1px solid var(--glass-stroke); backdrop-filter:var(--blur-4);
  -webkit-backdrop-filter:blur(26px) saturate(170%); box-shadow:var(--shadow-e3);
  will-change:transform; contain:layout style paint; }
@media (max-width:560px){ .stack-card{ backdrop-filter:none; background:var(--glass-strong); } }
```
**DOM (top→bottom):** `.card-top` (`.lbl` "六層技術棧" mono + `.live` dot+「FAB300 運行中」) → `.stack`
(four `.layer` rows) → `.card-foot` (`.big` "248" + `<small>`GPU + right `.cap` two lines).
```css
.layer{ display:flex; align-items:center; gap:10px; padding:8px 11px; border-radius:var(--r-layer,12px);
  background:var(--glass-inner); border:1px solid var(--glass-inner-stroke); box-shadow:0 1px 2px rgba(13,33,58,.04);
  transition:background var(--d-fast) var(--ease); }
.layer:hover{ background:rgba(59,130,196,.06); }
.layer .ic{ width:22px;height:22px;flex:0 0 auto;border-radius:7px; display:flex;align-items:center;justify-content:center;
  background:linear-gradient(160deg,rgba(59,130,196,.16),rgba(59,130,196,.05)); border:1px solid rgba(59,130,196,.2); }
.layer .ic svg{ width:12px;height:12px; stroke:#2b6aa0; stroke-width:2; fill:none; stroke-linecap:round; }
.layer .lt{ font-size:12px;font-weight:600;color:var(--ink);line-height:1.1; }
.layer .ld{ font-size:9.5px;font-weight:500;color:var(--ink-mute);letter-spacing:.02em; }
.layer .n{ margin-left:auto; font:700 10px/1 var(--font-mono); color:var(--cool-ink); font-variant-numeric:tabular-nums; }
.card-foot{ margin-top:14px; padding-top:13px; border-top:1px solid var(--hair); display:flex; align-items:flex-end; justify-content:space-between; }
.card-foot .big{ font:800 25px/1 var(--font-display); letter-spacing:-.02em; color:var(--ink); font-variant-numeric:tabular-nums; }
.card-foot .big small{ font-size:13px;font-weight:700;color:var(--cool-ink);margin-left:2px; }
.card-foot .cap{ font-size:10px;font-weight:500;color:var(--ink-mute);text-align:right;line-height:1.4; }
```
**Layer ordering (top→bottom):** `L6 決策迴路` / `L5 AI 算力底座` / `L4 MES 製造執行` / `L1–L3 設備數據整合`.
The collapse of L1–L3 into one row is a deliberate design call (signals "one integrated equipment‑data
plane"); the full six‑layer breakdown is told in long form on **Solutions**. Each `.ic` gets a distinct
single‑stroke SVG line icon — **no emoji, no fill**. The live dot uses `--cool` (5 px + 3 px halo); the
"FAB300 運行中" label is mono. (`--status-live` green is available but the card's live dot follows the
brand `--cool` per the mockup.)

### 6.6 Glass stat strip `.strip`
One glass panel holding 3 cells split by hairline pseudo‑element dividers (no extra markup).
```css
.strip{ display:grid; grid-template-columns:repeat(3,1fr); gap:6px; padding:15px clamp(14px,3.4vw,22px);
  background:var(--glass); border:1px solid var(--glass-stroke); border-radius:var(--r-5);
  backdrop-filter:var(--blur-2); -webkit-backdrop-filter:blur(18px) saturate(150%); box-shadow:var(--shadow-e1); }
.stat{ display:flex; flex-direction:column; gap:3px; padding:0 clamp(4px,2vw,14px); position:relative; }
.stat + .stat::before{ content:""; position:absolute; left:0; top:50%; transform:translateY(-50%); height:62%; width:1px; background:var(--hair); }
.stat .v{ font:800 var(--t-stat)/1 var(--font-display); letter-spacing:-.02em; color:var(--ink); font-variant-numeric:tabular-nums; }
.stat .v small{ font-size:12px;font-weight:700;color:var(--cool-ink); }
.stat .k{ font:500 var(--t-cap)/1.4 var(--font-display); color:var(--ink-mute); }
@media (max-width:640px){ .strip{ grid-template-columns:1fr; } .stat + .stat::before{ top:0; left:50%; transform:translateX(-50%); width:62%; height:1px; } }
```
Home headline strip (canonical 3): `6 層 · 端到端技術棧` / `99.9%+ · 系統可用度` / `跨區 · 災難備援架構`.
The full FAB300 figures live in an expanded by‑the‑numbers `.card` grid below the fold.

### 6.7 Generic glass panel/card `.card` (unifies v3 `.panel`/`.card`)
```css
.card{ position:relative; background:var(--glass); border:1px solid var(--glass-stroke); border-radius:var(--r-4);
  padding:var(--s-5); backdrop-filter:var(--blur-3); -webkit-backdrop-filter:blur(20px) saturate(160%);
  box-shadow:var(--shadow-e2); will-change:transform; contain:layout style paint;
  transition:transform var(--d-base) var(--ease), box-shadow var(--d-base) var(--ease), border-color var(--d-base) var(--ease); }
.card:hover{ transform:translateY(-2px); box-shadow:var(--shadow-e3); border-color:var(--hair-cool); }
.card--heavy{ background:var(--glass-strong); }   /* DEFAULT for any card with body-size text (AA) */
.card--reticle{ /* opt-in: 4 L-shaped --cool corner ticks, 1px, 10px — used sparingly */ }
.card--accent{ background:var(--glass-strong); }  /* contact CTA, case-study hero stat block */
.card--solid{ background:#fff; backdrop-filter:none; } /* below-fold dense pages to save blur budget */
```
**Rule:** any card containing body copy uses `.card--heavy` (or `.card--solid`); reserve plain `.card`
for visual/display cards. (Verified: body text on `--glass-strong` ≥ 7.8:1.)

### 6.8 Layer row — see §6.5 (`.layer`); reusable, accordion‑capable on Solutions/Technology.

### 6.9 Live / status dot
```css
.live i{ width:5px;height:5px;border-radius:50%; background:var(--cool); box-shadow:0 0 0 3px rgba(59,130,196,.18);
  animation:livepulse 2.4s var(--ease-out) infinite; }
@keyframes livepulse{ 0%,100%{ box-shadow:0 0 0 3px rgba(59,130,196,.18);} 50%{ box-shadow:0 0 0 5px rgba(59,130,196,.06);} }
@media (prefers-reduced-motion:reduce){ .live i{ animation:none; } }
```

### 6.10 Language switcher `.lang-switch` (trilingual — preserve v3 contract)
```css
.lang-switch{ display:inline-flex; gap:2px; padding:3px; border-radius:var(--r-full);
  background:rgba(255,255,255,.6); border:1px solid var(--hair); }
.lang-switch button{ min-width:44px; min-height:32px; padding:0 10px; border-radius:var(--r-full);
  font:600 .75rem/1 var(--font-display); color:var(--ink-soft);
  transition:background-color var(--d-fast) var(--ease), color var(--d-fast) var(--ease); }
.lang-switch button[aria-pressed="true"]{ background:var(--ink); color:#fff; }   /* dark pill on light pill */
.lang-switch button:hover:not([aria-pressed="true"]){ color:var(--ink); background:rgba(255,255,255,.7); }
.lang-switch button:focus-visible{ outline:2px solid var(--focus-ring); outline-offset:2px; }
```
Labels `繁` / `EN` / `简`. In nav **and** footer (mirrored). `aria-label` per locale. Reuses the v3 runtime
verbatim: `data-lang` attribute, `localStorage['sl-lang']`, no reload, updates `aria-pressed` (§9.3).

### 6.11 Footer `.footer`
3‑column grid on the mesh (transparent, `border-top:1px solid var(--hair)`), padding
`clamp(48px,7vw,80px) 0 clamp(32px,4vw,48px)`: col1 wordmark + descriptor, col2 sitemap (公司/能力/聯絡),
col3 language switcher + `hello@shinylogic.tech`. Below a hairline, mono meta lines in `--ink-mute`:
`USD 1 = RMB 7.2（規劃匯率）· 金額單位 RMB 萬 · 報價基準 2026 Q2` and
`FAB300 REFERENCE BUILD · CapEx 一次性 RMB 4.35 億 · 3 年 TCO RMB 6.07 億`, then
`© 2026 顯藝科技 ShinyLogic.`

### 6.12 Count‑up counters `[data-count]` (顆影)
Animated figure engine built into `script.js`. Any element with `data-count` animates from 0 to its target
once on reveal (triggered by `IntersectionObserver` at ≥15% / 40% for loose counters), then is unobserved.

**Attributes:**
```html
data-count="248"          <!-- numeric target (required) -->
data-decimals="1"         <!-- decimal places, default 0 -->
data-prefix="RMB "        <!-- prepended string, default "" -->
data-suffix="%+"          <!-- appended string, default "" -->
```
**CLS 0 by design:** on first render the engine measures the element's final-value width, then locks it via
`min-width` in JS — so no layout shift occurs as digits grow. `font-variant-numeric:tabular-nums` on all
counter elements ensures digits are fixed-pitch.

**Reduced‑motion + no‑JS:** the element's in‑HTML text is already the final value. Under `prefers-reduced-
motion`, JS calls `renderCounter(el, target)` immediately (no rAF loop). No-JS: the HTML value is shown as-
is without any interaction.

**Usage on the homepage:** tagged on `.settle-count` (hero `248`), the stat strip `6` / `99.9%+`, and the
compute section `248 GPU` and `RMB 4.35億` figures.

### 6.13 Wafer‑grid `.wafer-grid` — 248/256 compute visual

A 20 × 20 CSS grid (400 cells total) that renders a circular 300 mm wafer disc on the home `#compute`
section. Built dynamically by `initWaferGrid()` on DOMContentLoaded.

**Structure:**
- **400 `<i class="wd">` cells** are created and appended in a single `DocumentFragment`.
- **256 disc cells** (nearest‑to‑center by Euclidean distance, `.wd` with wave class) form the visible
  disc. The remaining **144 corner cells** receive `.wd--void` (`visibility:hidden`) — they occupy grid
  tracks so the silhouette stays circular, but are invisible.
- **248 filled cells** (`.wd.is-on`, filled `--cool`) represent active GPU dies; the outer **8 disc cells**
  are open rings (unfilled, `rgba(43,106,162,.24)` border only).
- **Wave classes `wv-0` – `wv-7`** are assigned by rank in disc (0 = center, 255 = rim), in 8 bands of
  32 cells each. CSS uses these to play a concentric reveal cascade when `.is-animating` is set.

**Concentric‑hairline SVG ring (`.wafer-ring`):** an `<svg>` absolutely positioned over the grid wrap,
containing a `<circle class="wafer-ring__circle">`. No fill, no glow — 1 px stroke `var(--cool)`. On
reveal (`.wafer-grid-wrap.is-in` added by the existing IO), the stroke animates in via
`stroke-dashoffset: 452 → 0` over **600 ms** (`--ease-out`, 100 ms delay).

**Mono label** (`.wafer-label`): `"248 / 256"` overlay in `--font-mono`, `--cool-ink`, `--hair-cool`
border, `rgba(255,255,255,.85)` background — bottom‑right of the wrap.

**Reveal animation:** on intersection (≥15% visible, `.wafer-grid-wrap`), JS adds `.is-animating` to
`.wafer-grid`. CSS transitions each `.wd` from `opacity:0; transform:scale(.6)` to final using the wave
bucket delay (0 / 60 / 120 / 180 / 240 / 300 / 360 / 420 ms × 220 ms duration via `@keyframes
wafer-dot-in`). `.is-animating` is removed after **700 ms** (JS `setTimeout`), returning cells to their
natural final state.

**Reduced‑motion:** `initWaferGrid()` returns before adding any IO observer; all cells render in their
default final state (`opacity:1; transform:scale(1)`). `stroke-dashoffset:0` pinned via
`prefers-reduced-motion` override in CSS.

**Performance:** ZERO `backdrop-filter`. All motion is `opacity` + `transform` + SVG `stroke-dashoffset`
(compositor‑only). The grid is scoped to `.p-home` and reuse on `technology.html` is planned (§8.4).

### 6.14 Delivery continuous timeline `.timeline-wrap` / `.timeline-axis` / `.timeline-rail`

The `#delivery` section on the homepage renders a single proportional time axis rather than four equal
bars, so gate spacing reflects actual schedule math.

**Desktop (≥769 px) — `.timeline-wrap`:** a flex column wrapping `.timeline-axis` (92 px tall) and a
phase detail row. The axis contains:
- **`.timeline-rail`** — 1 px absolute hairline, `background:var(--hair-cool)`, at `top:46px`.
- **`.tl-seg` segments** — absolutely positioned `height:18px` bands centered on the rail, colored
  `rgba(43,106,162,.06/.12/.06/.04)` per phase (建廠 / 裝機 / 試產 / 量産). Proportional widths match
  M1–M6 / M7–M15 / M16–M21 / M22+ from §12. Segment labels (`.tl-seg__label`) sit above the bar.
- **`.tl-gate` nodes** — 8 gate markers (G1–G8) absolute on the rail at true schedule positions.
  Each is a small circle (ring) straddling the hairline; labels (G1–G8) appear below.
- **Month markers** (M1, M6, M15, M21, M22+) at bottom of the axis.

**Mobile (<769 px) — `.delivery-phases`:** a 4-column (responsive down to 2-col → 1-col) stacked card
grid as a fallback; `.timeline-wrap` is `display:none`.

**Motion:** static — no animated widths, no JS interactions. `font-variant-numeric:tabular-nums` on
`.timeline-wrap`. ZERO `backdrop-filter`.

### 6.15 Phase 3 echo components (being added in Phase 3)

Three new Foundation classes that extend the existing motif grammar to inner pages. Document them here so
§11.4 "every shipped class appears in §6/§7" is satisfied before they land.

#### `.layer-stack` — six‑layer literal diagram
A static stack diagram showing L1 → L6 in physical stacking order, for use on `about.html` and
`solutions.html`. Structure: a 1 px `--cool` vertical spine with per‑layer horizontal node ticks at each
level, progressive glass-tint deepening from L1 (lightest) to L6, L6 capped (closed top),
L1–L3 bracketed as one equipment-data plane (matching the §6.5 stack card's single merged row), and L-index
labels (`L1`–`L6`) in `--font-mono` optically centered on each tick. No backdrop-filter; no animation —
this is the full six-row architecture made static and literal.

#### `.ring-focus` — inner‑page hero echo
One concentric-hairline ring per inner‑page hero. On `.is-in` (added by the existing `IntersectionObserver`
reveal, same as all `.reveal` elements), the ring "settles into focus": `scale(1.06) → scale(1)` +
`opacity:0 → target` over **~450 ms** (`--ease-out`). One `.ring-focus` per hero — never stacked.
Same "settle into precision" grammar as the homepage `.stack-card` settle, applied to the ring motif.

#### `.cta-concentric` — shared Foundation CTA class
A single class that replaces per-page copy-pasted concentric-hairline CTA block markup. Encapsulates the
concentric ring backdrop (two rings: outer r≈220, inner r≈160, opacity .15/.10 as specified in §7 motif 4),
the `.card--accent` wrapper, and the CTA heading/button layout. Use this class on every page's closing CTA
block — do not write a custom inline SVG ring per page.

### 6.16 v3 components REMOVED in v4 (do not port)
`.grain` (SVG noise) · the rotating 300 mm wafer hero SVG · the blueprint micro‑grid · `.section-index`
big faint numbers · `.reticle` as a *default* surface (now opt‑in `.card--reticle`) · the animated
`.marquee` partner strip (→ static text **trust strip**) · the top `.statusbar` (→ footer). The light‑glass
nav pill is the only chrome above the fold.

> **Cross‑ref:** §6.13 (`.wafer-grid`) is the v4 replacement for the v3 rotating 300 mm wafer SVG. The
> disc form is preserved; rotation and grain are removed.

---

## 7. Signature Motifs

v3 carried 7 motifs; v4 **keeps 3, adds 4**, each implemented once and used sparingly so it reads as
engineering, not decoration.

1. **Brand glyph (new wordmark mark).** 22×22 rounded square (6 px), vertical gradient `#1d4f7c→#3b82c4`,
   one 1.7 px white "pulse trace" inside. The white pulse line appears **nowhere else** except the live‑dot
   halo — it is the remembered silhouette.
   `<rect x=2 y=2 width=20 height=20 rx=6 fill=url(#g)/><path d="M8 15.5L11 8.5L13 12.5L16 8.5" stroke=#fff stroke-width=1.7 .../>`
2. **The glass‑layering metaphor.** Four reading layers — mesh (substrate) → ink on mesh (device data) →
   glass panels (instrumentation) → nav pill (control). This guides z‑index and keeps glass *selective*.
3. **Six‑layer stack** (reinterpreted from v3's accordion): promoted to the hero brand element (§6.5);
   the full six‑row spec lives as a static diagram on Solutions/About (Phase 3: `.layer-stack`, §6.15).
4. **Concentric hairline** (new — the reticle reborn): a 1 px `--cool` ring, no fill/glow, in exactly three
   places — behind the nav glyph (r≈14, .25), as the "coverage zones" backdrop on the contact CTA (r≈220
   + 160, .15/.10), and as the dashed section divider on Solutions/Case‑studies. Shared via `.cta-concentric`
   (§6.15) on every page's closing CTA. Also used as a single inner-page hero echo via `.ring-focus` (§6.15).
   This is metrology language in one round motif. **Identity is static; only its arrival animates.**
5. **Mono telemetry** (preserved): kickers, unit tags, `L1–L6` indices, "FAB300 運行中", "// FIG.0x" — all
   IBM Plex Mono in `--ink-mute`/`--cool-ink`. The mesh (§2.5) is the only soft element; its desaturated
   steel‑blue + neutral blobs evoke cleanroom light, never warm/candy tones.
6. **Wafer disc** (new — replaces v3 rotating wafer): the `.wafer-grid` (§6.13) renders a 20×20 dot grid
   carved into a circular disc (256 cells visible, 248 filled `--cool`, 8 open rim rings) — a literal
   count of the 248 active GPU dies. It is a diagram, not a logo. The disc's IDENTITY is static; only its
   ARRIVAL animates (concentric wave fill, once on reveal). ZERO backdrop-filter; zero `infinite` loops.
   Placed on home `#compute`; to be reused on `technology.html` (§8.4).
7. **Settle light band** (new — the homepage one-shot signature): `.settle-sweep` is the single use of a
   moving light element on the site — a translucent band sweeping the stack card once on first view, then
   gone. See §5 "Settle (one‑shot)" for full timing spec. Like the concentric hairline and the wafer disc:
   **the motif's IDENTITY is static (the stack card at rest); only its ARRIVAL animates.**

---

## 8. Page‑by‑Page Revamp Plan

Section IDs and the 7‑page structure are inherited from v3; the visual vocabulary is new. Map each v3
section → v4 component.

### 8.1 首頁 `index.html` (primary canvas)
| v3 section | v4 component |
|---|---|
| top statusbar | **removed** (→ footer) |
| `nav` | §6.1 glass nav pill |
| `hero` | §6.3 hero + §6.5 stack card (replaces the wafer) |
| `marquee` | static **trust strip** (one mono line, hairline top/bottom): `NVIDIA Blackwell Ultra · Applied SmartFactory FAB300 · AVEVA PI · Quantum‑X800 · Spectrum‑X · Claroty/Nozomi · IEC 62443 · SEMI E187 · ISA‑95` |
| `stats` | §6.6 strip (3 cells) + by‑the‑numbers `.card--heavy` grid below |
| `architecture` | §6.5 visual on home; full content → Solutions |
| `capabilities` | 6 × `.card` (3→2→1 cols) |
| `compute` | 2‑col narrative + 248‑GPU stat block + concentric‑hairline motif |
| `mes` | 7‑chip `.card` |
| `delivery` | 4‑col phase strip (static bars, no animated width) |
| `assurance` | metric row + tag row |
| `contact` | `.card--accent` + concentric hairline (§7.4) |
| `footer` | §6.11 |

### 8.2 關於 `about.html`
Hero (no stack card) · mission prose + 4 badge tags + pull‑quote `.card` · **static six‑row architecture
diagram** (L1–L6 full) · governance 2×2 `.card` grid (RACI / 8 Gate / Risk / DR Drills) · 4‑col phase strip
· leadership **kept hidden** (needs real founder data) · contact CTA.

### 8.3 解決方案 `solutions.html`
Page hero · **the** full six‑layer architecture diagram (long form) · SLA `.card` grid (RTO≤4hr / RPO≤15min
/ 良率≥90% / SLO≥95%) · "we own it, not a subcontractor" 2‑card diff · 6 solution blocks (AI/Storage, MES,
Network, Security, DR, Integration) as `.card` · contact CTA.

### 8.4 技術 `technology.html`
Page hero · AI compute: narrative + spec rows + the **248‑GPU dot grid** (256 dots, 248 filled, `--cool`,
concentric‑hairline backdrop) · network fabric (Quantum‑X800 / Spectrum‑X / ConnectX‑8) · MES 7‑chip card ·
data & AI (AVEVA PI / Lakehouse / Agentic RAG / Digital Twin) · security 3‑card · DR with concentric‑hairline
diagram · compliance tag row (等保 2.0 三級 / 密評 / IEC 62443 / SEMI E187 / ISA‑95) · contact CTA.

### 8.5 方法論 `case-studies.html`
Page hero · 8‑cell CapEx mix `.card` table (mono, tabular) · 4‑phase timeline · outcomes 4‑cell SLA grid ·
risk/governance 2‑card · cross‑fab "100% 歸檔跨廠範本" card (3 mini‑stats) · contact CTA.

### 8.6 招募 `careers.html`
Page hero · "為何加入" 3 `.card` (拿授權、拿責任 / 晶圓廠級實戰 / 跨廠範本歸檔) · 92‑person 4‑phase strip
(建廠 9 → 裝機 45 → 試產 85 → 量產 92) · teams 6‑card grid · open‑roles `.card`‑styled table · culture 3‑block ·
apply CTA (`.card--accent`).

### 8.7 聯絡 `contact.html`
Page hero (centered) · contact form in `.card--accent` (name/email/company/inquiry `<select>`/message;
every input has `<label for>`; `<button type=submit>`; static demo → inline `.form__success`) · HQ
coordinate `.card` with concentric‑hairline · 3 engagement‑model cards (預約諮詢/範疇討論/建置規劃) ·
inquiry‑types card.

---

## 9. Preservation Contract
Inherited unchanged — these are product contracts, not aesthetic choices. Do not "improve" them.

### 9.1 Content / data (verbatim) — see §12 for the full spine
248 AI GPU (3×GB300 NVL72=216 + 4×HGX B300=32) · 六層技術棧 (設備數據→平台→MES→AI算力→決策迴路→跨區災備) ·
99.9%+ 跨區災備可用度 · FAB300 / Applied SmartFactory MES · 92‑person 4‑phase hiring · CapEx RMB 4.35 億 ·
3 年 TCO 6.07 億 · 300K WSPM · RTO≤4hr / RPO≤15min · 良率≥90% / SLO≥95%.

### 9.2 Voice
Precise, confident, engineering‑grade, restrained. Numbers lead. No hype adjectives, no `!`, no emoji.
Currency always carries its unit (`RMB 4.35 億` / `RMB 43,459 萬`).

### 9.3 Trilingual i18n (reuse v3 runtime verbatim)
- Default **繁體中文 (`zh-Hant`)**; the in‑HTML text in every page is the 繁中 value and the **no‑JS fallback**.
- Switcher `繁 / EN / 简` in nav + footer; storage `localStorage['sl-lang']`; values `zh-Hant|en|zh-Hans`; no reload.
- `i18n-dict.js` (generated, `window.I18N = {zh-Hant,en,zh-Hans}`) loaded `defer` **before** `i18n.js`
  (runtime) **before** `script.js`. Runtime applies `[data-i18n]`, `[data-i18n-html]`, `[data-i18n-attr]`,
  sets `document.documentElement.lang`, wires `[data-lang]` buttons, dispatches `sl:langchange`.
- Missing key → fall back `zh-Hant` → in‑HTML text (never blank). If `window.I18N` absent, still set `lang`
  + sync switchers.
- **Never translate:** product/standard names (NVIDIA GB300 NVL72, HGX B300, Blackwell Ultra, Quantum‑X800,
  Spectrum‑X, ConnectX‑8, Applied SmartFactory FAB300, AVEVA PI, Omniverse, Claroty, Nozomi, SECS‑GEM,
  GEM300, OPC UA, IEC 62443, SEMI E187, ISA‑95, SECS/GEM), numerals, units, %, M‑months, RTO/RPO/SLO/WSPM/PUE.
  `等保 2.0` → EN `China MLPS 2.0 Level 3`; all other standard names are byte‑identical across locales.

### 9.4 Accessibility bar (inherited from v3)
Semantic landmarks; one `<h1>`/page; keyboard‑operable everything; visible `:focus-visible` 2 px
`--focus-ring` ring + 3 px offset; decorative SVG `aria-hidden`; meaningful `alt`; **body text meets AA on
the light mesh** (`--ink`/`--ink-soft`; `--ink-mute` labels only; `--ink-mute-aa` for readable secondary);
mobile nav `<button aria-expanded aria-controls>`; touch targets ≥44×44; body ≥16 px mobile;
`prefers-reduced-motion` honored; forms fully labelled; valid HTML5; no console errors; no layout shift.

### 9.5 Progressive enhancement
No‑JS: pages readable in 繁中 (the `<noscript>` block neutralizes `.reveal` hidden state). No‑`backdrop-filter`:
opaque‑white fallback. No‑CJK‑font: PingFang → Noto → system‑ui. No `filter: blur`: mesh hides, content on
`#f4f6f9`.

### 9.6 Files / social (inherited, restyled)
7 root HTML files + shared `styles.css`, `script.js`, `i18n-dict.js`, `i18n.js`, `favicon.svg`,
`og-image.png`, `og-card.html`, `DESIGN.md`. Per‑page OG tags; `theme-color` → `#f4f6f9` (was `#07090C`);
`favicon.svg` → v4 glyph on light; `og-image.png` regenerated from a light‑glass `og-card.html`.
**Brand/media assets:** `logo.png` — circular iridescent emblem, the nav + footer brand mark (§6.1, every
page). `init.mp4` (~18 MB) — homepage hero background video (§6.3 Hero video), homepage only.

---

## 10. Implementation & Migration

- **Stack: keep vanilla HTML/CSS/JS + CSS custom properties. No framework, no build step.** 7 static pages
  on GitHub Pages; CSS variables give the full token system; the i18n runtime already exists; a framework
  would force a build and break the deploy. (Unanimous across the panel.)
- **Build fresh in `shiny2/`** (not an in‑place mutation of `shiny-logic/`): the visual change touches ~80%
  of the stylesheet; a line‑by‑line port would inherit v3 motifs v4 explicitly removes.
- **Copy verbatim** from `shiny-logic/`: `i18n.js` (unchanged), `i18n-dict.js` (then add new keys, keep all
  existing), the directory structure, and the reveal‑observer + accordion handlers from `script.js`. Restyle
  `favicon.svg` / `og-card.html`. **Drop** from `script.js`: GPU dot‑grid generator if static, marquee,
  signal‑pulse, wafer‑rotation, and the **theme toggle** (light‑only now).
- **`styles.css` organization** (single file, numbered blocks): `0` reset/@import · `1` tokens (§2–§5) ·
  `2` mesh · `3` type utilities · `4` layout (`.wrap`/`.section`/grids) · `5` components (§6, Foundation) ·
  `6` motion · `7` `@supports`/PE fallbacks · `8` page‑scoped `.p-<page>` rules. Foundation is the source of
  truth; page blocks add only scoped rules.

---

## 11. Risks & Mitigations

### 11.1 Glass text contrast (CRITICAL — verified)
Translucent white over the mesh can fail AA for body text; the mockup's `--cool`/`--ink-mute` already do
(§14). Mitigations, in order:
1. **Body copy never sits on bare `--glass` near the glow.** Prose lives in `.card--heavy` (`--glass-strong`
   .78) — interior composites to ~.92 white; `--ink-soft` ≥ 7.8:1. The hero stack card is `--glass-strong`
   for the same reason.
2. **Demote unsafe tokens** (done): `--cool`/`--ink-mute` are fill/label/large‑only; `--cool-ink`/`--cool-deep`/
   `--ink-mute-aa` carry body text & links. Emphasis gradient caps its light stop at `--cool-ink` for text <24 px.
3. **Single‑source opacity tuning:** if QA finds a corner case, bump `--glass` from .62 to .72 globally — never per‑page.
4. **Links on bare mesh** (no card) use `--cool-deep` (6.1:1 on bare mesh); `--cool` on bare mesh fails even large.
5. **Audit gate:** sample `--ink`/`--ink-soft`/`--ink-mute-aa`/`--cool-ink` on mesh, `--glass`, `--glass-strong`
   at 1440/1024/768/390. Any sample <4.5:1 → bump `--glass` and re‑test. (Composite formula in §14.)

### 11.2 `backdrop-filter` performance (HIGH)
Each blurred surface forces GPU compositing. Mitigations: ≤3 blurs visible/viewport (≤2 internal pages);
default `--blur-2` (18 px), reserve `--blur-4` (26 px) for the single hero card; mobile ≤560 px drops the
card's `backdrop-filter` → `--glass-strong`; **never animate** `backdrop-filter`; `will-change:transform` +
`contain` on glass; mesh blur is on **two fixed pseudo‑elements**, not per‑panel — if it's the bottleneck,
swap the mesh to a pre‑blurred PNG (one cached compositor layer); Lighthouse on a throttled Moto‑G4 profile,
no paint frame >50 ms.

**Phase 1 implementation (opaque below‑fold grids):** Dense, text‑heavy card grids that appear below the
viewport fold use scoped opaque rules (`background:#fff; backdrop-filter:none`) rather than the default glass
`backdrop-filter:var(--blur-3)`. This keeps the active blur count within budget on every page. The approved
classes are listed in `styles.css` under the `/* === perf: opaque below-fold grids */` block. Hero‑adjacent
surfaces (`.nav`, `.stack-card`, `.strip` on home) retain their blur. The `.card--solid` modifier class is
the semantic escape hatch for any future explicitly opaque card.

### 11.2.1 Phase 2/3 motion: ZERO additional `backdrop-filter` (CONFIRMED)
The Settle animation (§5), the Wafer‑grid reveal (§6.13), and the Ring‑focus reveal (§6.15) add **zero**
new `backdrop-filter` surfaces. All motion is strictly:
- `opacity` + `transform` (compositor layers, no paint).
- SVG `stroke-dashoffset` (GPU path).
- No `filter`, no `clip-path` animation, no `background-color` tween on glass surfaces.

The Phase 2 blur budget is unchanged from Phase 1: nav pill + stack card + stat strip = 3 simultaneous
`backdrop-filter` surfaces on home above-fold. Lighthouse paint-frame gate: **no frame >50 ms** on a
throttled Moto‑G4 profile. This gate applies to all Phase 2/3 motion additions.

### 11.3 Looking generic / "AI slop" (HIGH)
The design system *is* the mitigation: desaturated asymmetric mesh (no purple/pink), single accent hue,
the six‑layer stack card as defensible brand IP, real numbers (`248`, not `200+`; 3‑cell strip not 5),
mono telemetry + IBM Plex Mono, no emoji / 3D / stock photos / logo marquee / "as seen in," and the §9.2
voice rules enforced visually by the kicker/mono micro‑typography.

### 11.4 Brand drift during build (MEDIUM)
This file is the contract. Every component has a §6 entry; every motif a §7 entry. QA checks shipped styles
against §6/§7 — any unlisted class, animation, or element is a defect. Amend the spec first, then implement.

---

## 12. Source‑Facts Appendix (inherited)
Data spine — source from here, never invent. v4 re‑presents these unchanged.
- **Company:** 顯藝科技 / ShinyLogic — intelligent wafer‑fab IT/OT full‑stack integrator. Contact `hello@shinylogic.tech`.
- **CapEx 一次性:** RMB 43,459 萬 ≈ 4.35 億 (incl. 8% 預備金 3,219 萬). **3 年 TCO:** 60,727 萬 ≈ 6.07 億. **OpEx:** 5,756 萬/年.
- **AI 算力:** 3×GB300 NVL72 (216 GPU) + 4×HGX B300 (32 GPU) = **248 AI GPU**; GB300 NVL72 ≈ USD 6.0M/rack, ≈132 kW, 液冷. 儲存 4 PB NVMe.
- **CapEx mix:** AI 算力與儲存 36.1% · 平台軟體(含 MES) 20.4% · 網絡 7.1% · DR 6.0% · 資安 5.8% · 機房/液冷/供電 5.3% · 中控/視覺 2.2% · 企業整合 5.1% · 消防安防備件 2.6% · 員工設備 2.1% · 不可預見 7.4%.
- **MES:** Applied SmartFactory FAB300 (AMAT); License+實施 ≈ USD 6.5M (RMB 4,680 萬); 年維護 ≈ 700 萬/年; 實證 **300K WSPM**. Modules: Dispatching/WIP, Genealogy, APC R2R+FDC, Recipe/RMS, Scheduling/APS, SPC/YMS, EAP/SECS‑GEM (GEM300).
- **網絡:** Quantum‑X800 InfiniBand 144‑port 800 Gb/s XDR · Spectrum‑X SN5600 800 Gb/s · ConnectX‑8 SuperNIC + LinkX.
- **資安:** Claroty/Nozomi (OT) · NGFW · SIEM/SOAR · EDR/IAM/PAM · SOC 24×7. 對齊 ISA‑95 / IEC 62443 / SEMI E187.
- **DR:** 溫備援跨區域, 異步複製, SD‑WAN 雙 ISP, warm standby + 2×HGX B300 關鍵推理. **RTO ≤ 4 hr / RPO ≤ 15 min.** DR 年運維 576 萬/年.
- **階段別 CapEx:** 建廠 M1–6 8,318 (19.1%) · 裝機 M7–15 23,829 (54.8%) · 試產 M16–21 8,884 (20.4%) · 量產 M22+ 2,428 (5.6%).
- **治理:** 8 道 Gate · RACI (每議題唯一 A) · 風險三級升級 · DR 季度演練. **結果:** 良率 ≥ 90% · SLO ≥ 95% · 跨廠模板 100% 歸檔.
- **編制:** 92 人 (建廠 9 → 裝機 45 → 試產 85 → 量產 92).
- **規劃匯率:** USD 1 = RMB 7.2 · 金額單位 RMB 萬 · 報價基準 2026 Q2.

---

## 13. CSS Token Quick‑Reference
```css
:root{
  /* ink */ --ink:#0a1420; --ink-soft:#3d4f63; --ink-mute:#6b7d92; --ink-mute-aa:#55677c;
  /* cool */ --cool:#3b82c4; --cool-ink:#2b6aa2; --cool-deep:#1d4f7c; --cool-soft:#79a8d8; --cool-mist:rgba(123,168,216,.18);
  /* surfaces */ --bg-page:#f4f6f9; --glass:rgba(255,255,255,.62); --glass-strong:rgba(255,255,255,.78);
  --glass-inner:rgba(255,255,255,.46); --glass-stroke:rgba(255,255,255,.70); --glass-inner-stroke:rgba(255,255,255,.60);
  --glass-ring-cool:rgba(123,168,216,.18); --bg-kicker:rgba(255,255,255,.55);
  --bg-button-dark:linear-gradient(180deg,#16273a,#0a1420);
  /* status/form/lines */ --status-live:#10b981; --form-error:#c43b3b; --focus-ring:#2b6aa2; --focus-halo:rgba(59,130,196,.32);
  --hair:rgba(10,20,32,.08); --hair-strong:rgba(10,20,32,.14); --hair-cool:rgba(123,168,216,.22);
  /* shadows */
  --shadow-e1:0 1px 0 rgba(255,255,255,.7) inset,0 8px 26px -16px rgba(10,20,32,.35);
  --shadow-e2:0 1px 0 rgba(255,255,255,.8) inset,0 0 0 1px rgba(123,168,216,.12),0 20px 40px -22px rgba(13,33,58,.45);
  --shadow-e3:0 1px 0 rgba(255,255,255,.8) inset,0 0 0 1px rgba(123,168,216,.18),0 30px 60px -28px rgba(13,33,58,.5),0 12px 26px -18px rgba(13,33,58,.4);
  --shadow-button:0 1px 0 rgba(255,255,255,.18) inset,0 6px 16px -8px rgba(10,20,32,.55);
  /* blur */ --blur-1:blur(10px) saturate(140%); --blur-2:blur(18px) saturate(150%); --blur-3:blur(20px) saturate(160%); --blur-4:blur(26px) saturate(170%);
  /* type */ --font-display:"Plus Jakarta Sans","PingFang TC","Noto Sans TC",system-ui,sans-serif;
  --font-mono:"IBM Plex Mono","SF Mono",ui-monospace,monospace;
  --t-hero:clamp(2.0rem,1.1rem + 3.9vw,3.4rem); --t-h1:clamp(1.75rem,1.2rem + 2.4vw,2.5rem);
  --t-h2:clamp(1.5rem,1.1rem + 1.8vw,2.0rem); --t-h3:clamp(1.2rem,1.0rem + 0.9vw,1.4rem);
  --t-stat:clamp(1.6rem,1.1rem + 2.2vw,2.2rem); --t-stat-big:clamp(2.2rem,1.4rem + 3.6vw,3.4rem);
  --t-lede:clamp(1.05rem,0.98rem + 0.4vw,1.2rem); --t-small:.875rem; --t-kicker:.6875rem; --t-mono-tag:.625rem; --t-cap:.625rem;
  /* spacing */ --s-1:4px;--s-2:8px;--s-3:12px;--s-4:16px;--s-5:24px;--s-6:32px;--s-7:48px;--s-8:64px;--s-9:96px;--s-10:128px;
  /* radius */ --r-1:6px;--r-2:9px;--r-3:11px;--r-4:13px;--r-5:18px;--r-6:24px;--r-layer:12px;--r-full:999px;
  /* motion */ --ease:cubic-bezier(.2,.7,.2,1); --ease-out:cubic-bezier(.16,1,.3,1); --ease-spring:cubic-bezier(.34,1.56,.64,1);
  --d-fast:150ms; --d-base:250ms; --d-slow:450ms;
}
```

---

## 14. WCAG Contrast Matrix (measured)
Composite formula: `flattened = fg·α + bg·(1−α)`, then WCAG luminance ratio. **Worst‑case background** =
standard glass `.62` over the darkest mesh region (blue blob over base ≈ `rgb(203,219,238)`). AA = 4.5:1
body / 3:1 large (≥18.66 px bold or ≥24 px).

| Text token | on `--glass` .62 | on `--glass-strong` .78 | on bare mesh | Verdict / role |
|---|---|---|---|---|
| `--ink` #0a1420 | 16.35 | 17.24 | 13.19 | ✓ primary text anywhere |
| `--ink-soft` #3d4f63 | 7.43 | 7.83 | 5.99 | ✓ body anywhere |
| `--ink-mute` #6b7d92 | 3.73 | 3.93 | 3.01 | ✗ body — **labels/large only** |
| `--ink-mute-aa` #55677c | 5.13 | 5.41 | 4.13 | ✓ body on glass (large on bare mesh) |
| `--cool` #3b82c4 | 3.58 | 3.78 | 2.89 | ✗ body — **fills/large only** |
| `--cool-ink` #2b6aa2 | 5.03 | 5.30 | 4.06 | ✓ body links on glass (large on bare mesh) |
| `--cool-deep` #1d4f7c | 7.53 | 7.94 | 6.07 | ✓ emphasis / links on bare mesh |
| `--cool-soft` #79a8d8 | 2.21 | 2.33 | 1.78 | ✗ **never text** — fills/focus only |
| `#fff` on `#0a1420` button | — | — | — | ✓ ~17:1 |

---

## 15. QA Gate Checklist
- [ ] All 7 pages render at 1440 / 1024 / 768 / 390.
- [ ] Body‑text samples ≥ 4.5:1 on mesh, `--glass`, `--glass-strong` (use §14 method) at the 4 widths.
- [ ] No `--cool`/`--ink-mute`/`--cool-soft` used for body‑size readable text; links use `--cool-ink`/`--cool-deep`.
- [ ] `prefers-reduced-motion: reduce` removes all non‑essential motion on all pages.
- [ ] `prefers-color-scheme: dark` does **not** trigger a dark theme (reduce‑brightness only).
- [ ] No‑JS: every page readable in 繁中; form "submit" doesn't break (static demo).
- [ ] Switch locale 3× across 3 pages: no missing key, no double‑apply, no layout break; `sl-lang` persists.
- [ ] ≤3 `backdrop-filter` surfaces visible per viewport; Lighthouse perf ≥ 90 home / ≥ 95 others; no paint >50 ms (throttled).
- [ ] 44×44 targets; visible focus rings; accordions `aria-expanded`/`aria-controls`; one `<h1>`/page; valid HTML5; 0 console errors; CLS < 0.1.
- [ ] `og-image.png` regenerated; per‑page OG tags; `favicon.svg` swapped; `theme-color` = `#f4f6f9`.
- [ ] Every shipped class/animation/element appears in §6/§7 (no unlisted additions).

---

## Changelog
- **2026‑06‑25** — Phase 2 homepage signature + Phase 3 echo components documented. Added §5 "Settle
  (one‑shot)" named motion entry (`.is-before-settle` / `.is-settled`, 4 keyframes, self-terminating,
  zero backdrop-filter). Added §6.12 count-up `[data-count]` engine spec. Added §6.13 `.wafer-grid`
  component spec (20×20 grid, 256-cell disc, 248 filled `--cool`, `wv-0..wv-7` wave cascade, `.wafer-ring__circle`
  SVG hairline, `.wd--void` corner voiding, `initWaferGrid()`). Added §6.14 `.timeline-wrap` / `.timeline-axis` /
  `.timeline-rail` delivery continuous timeline spec (G1–G8 gates, 4 proportional segments, mobile
  `.delivery-phases` fallback). Added §6.15 Phase 3 echo components (`.layer-stack`, `.ring-focus`,
  `.cta-concentric`). Updated §7 from "3+2" to "3+4" motifs, added wafer disc (motif 6) and settle light
  band (motif 7); added static-identity/arrival-only-animates principle to concentric hairline, wafer disc,
  and settle band. Updated §11.2.1 to reaffirm zero `backdrop-filter` and ≤50 ms paint gate for all
  Phase 2/3 additions. Old §6.12 (v3 removals) renumbered to §6.16.
- **2026‑06‑25** — Phase 1 foundation fixes: defined `--t-body:1rem` token (§3.2); fixed `#2b6aa0` hex typo → `var(--cool-ink)` in `.layer .ic svg`; removed render-blocking `@import` font (HTML `<link>`s carry it); repaired phantom `.glass` fallback selectors in `prefers-contrast:more` and `@supports not backdrop-filter` blocks (replaced with real surface classes); trust-strip text upgraded to `--ink-soft` (5.99:1 on bare mesh, AA); reduced-motion hover transforms neutralized; contact form static submit handler added; opaque below-fold grid rules added per §11.2; no-op `style="--i:0"` removed; HQ coordinate double-space → ` · ` in all i18n locales.
- **2026‑06‑24** — Brand mark switched to `logo.png` (circular emblem) beside the wordmark in nav + footer
  (§6.1); old SVG glyph superseded for the nav, kept as favicon. Added homepage‑only hero background video
  `init.mp4` with an AA legibility scrim + reduced‑motion/mobile mesh fallback (§6.3); inner pages keep the
  mesh hero. Registered `logo.png` + `init.mp4` in §9.6.

---
*End of v4 DESIGN.md. Build to this. When this must change, change this file first — then the code.*
