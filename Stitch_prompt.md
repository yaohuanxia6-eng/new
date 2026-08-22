# Stitch Prompt — Personal Website Prototype

## Overview

Design a high-fidelity prototype for a personal website. The site has 4 pages: **Home**, **About**, **Projects**, and **Contact**. The overall aesthetic is ultra-minimal, premium, and calm — warm light gradients, subtle glassmorphism, and clean typography. No real person photos or avatars should appear anywhere in the prototype; use abstract shapes, geometric placeholders, or gradient blobs instead.

---

## Global Design System

**Color palette:**
- Background: soft off-white to warm cream gradient (`#FAF8F5` → `#F0EDE8`)
- Surface / glass cards: `rgba(255, 255, 255, 0.55)` with `backdrop-filter: blur(20px)`
- Border: `rgba(255,255,255,0.4)` hairline
- Primary text: deep charcoal `#1A1714`
- Secondary text: warm gray `#7A7370`
- Accent: muted rose-coral `#E07B6A` or dusty amber `#D4956A` — use sparingly
- Gradient blobs: pastel peach `#F4C9B3`, blush `#EEC5D0`, lavender `#C9C3E8`, warm cream

**Typography:**
- Headings: elegant serif (e.g., Lora, Playfair Display, or DM Serif Display), weight 400–600
- Body / UI labels: geometric sans-serif (e.g., Inter or DM Sans), weight 300–500
- All text sizes generous and well-spaced; line-height ~1.65 for body

**Elevation / depth:**
- Large soft blurred gradient blobs float in the background at low opacity (~0.35)
- Glass cards sit above the blobs with frosted blur + hairline border
- Content text sits cleanest on top, highest z-order

**No photos.** Replace any avatar or project image placeholder with a rounded rectangle filled with a soft gradient (`from pastel peach to blush`) and a subtle geometric icon or an abstract shimmer pattern.

---

## Navigation

- **Fixed to the top-right corner** of every page, always visible
- Layout: Logo / name on far left (small, light weight serif); nav links flush right
- Nav links: `Home · About · Projects · Contact`
- Style: minimal pill or plain text links; active state = accent color underline; inactive = secondary text color
- Background: `rgba(250,248,245,0.75)` with `backdrop-filter: blur(12px)`, no heavy border — just a faint bottom shadow
- On scroll: nav becomes slightly more opaque
- Clicking any nav link smooth-scrolls (single-page layout) or routes to that page

---

## Page 1 — Home (Hero)

**Layout:** Full-viewport hero, vertically and horizontally centered content.

**Background:**
- 3–4 large soft-focus gradient blobs drifting slowly behind the content (like Perplexity's floating glass orbs but flatter and warmer in tone — peach, blush, soft lavender)
- No photo. Pure abstract color field.

**Center element — Glassmorphism Chat Dialog:**
Inspired by Perplexity's search bar aesthetic. A floating frosted-glass panel, ~600px wide, centered on screen:
- Rounded corners (~20px radius)
- Glass surface: `background: rgba(255,255,255,0.6); backdrop-filter: blur(24px); border: 1px solid rgba(255,255,255,0.5);`
- Soft drop shadow: `0 8px 40px rgba(180,140,120,0.15)`
- Inside the panel:
  - Top: a short italic prompt label in secondary text color, e.g., *"Ask me anything about myself…"*
  - Main area: a single-line or short multi-line text input field (styled minimally, no hard border)
  - Bottom row: a row of soft icon buttons (representing: thinking mode, files, image, link, mic) + a send button (small rounded pill, accent color)
- Below the panel: two small CTA ghost-pills, e.g., `View Projects` and `Download CV`

**Above the panel (headline zone):**
- Small eyebrow text: `"Hi, I'm [Name]"` — serif, warm gray
- Large serif headline: `"Product thinker. Builder. Curious mind."` — 48–56px, charcoal
- No subtext needed; let the dialog box speak for itself

---

## Page 2 — About

**Layout:** Two-column on desktop (left: text bio + skills; right: experience timeline), single-column on mobile.

**Section 1 — Bio & Capability Model:**
- Left column: short bio paragraph (3–4 lines placeholder text), warm charcoal serif
- Below bio: a skill / capability visualization — NOT a bar chart. Use a soft radial or hexagonal cluster of rounded pill tags grouped by category (e.g., "Product", "Design", "Engineering", "Data"). Each group has a faint pastel background blob behind it. Pills use glass-card treatment.
- No avatar photo. Top of bio column may have a small abstract monogram or geometric logomark as identity anchor.

**Section 2 — Work Experience:**
- Right column (or below bio on mobile)
- Vertical timeline: thin warm-gray line down the left, each entry has a small dot marker (accent color)
- Each entry card:
  - Role title (serif, charcoal, 18px)
  - Company name (sans, accent color, 14px)
  - Period (sans, gray, 12px)
  - 2-line description
  - Row of small skill tags at bottom
- Cards have subtle glass treatment on hover

---

## Page 3 — Projects

**Layout:** Shelf / folder aesthetic. Inspired by Shopify Editions bookshelf — projects displayed as physical objects on a horizontal shelf, with depth and slight perspective tilt.

**Section 1 — My Projects (Main Shelf):**
- A realistic-feeling wooden or frosted shelf element at center of screen (subtle ambient shadow above and below the shelf plank)
- On the shelf: 3–5 project "folders" or "cards" standing upright like books or tabbed folders:
  - Each folder: ~180×220px, slightly tilted 2–4° alternating, cast a small drop shadow onto the shelf
  - Folder surface: gradient fill (each project gets a unique warm-toned gradient: e.g., peach→rose, cream→amber, blush→lavender)
  - On the folder face: project name in bold serif (white or dark depending on background), a small category tag (e.g., "Product", "AI", "Design")
  - Hover state: folder lifts slightly (translate-y -8px), shadow deepens, reveals two ghost-pill buttons: `Open` and `Details`
- Below the shelf: a small timeline scrubber (like Shopify Editions) showing project names in chronological order

**Section 2 — Other Explorations:**
- Below the main shelf, a looser grid (2–3 columns) of smaller glass cards
- Each card: gradient placeholder rectangle (no photo), project name, one-line description, 2 skill tags
- Card style: full glassmorphism, softer than shelf folders

---

## Page 4 — Contact

**Layout:** Centered, single-column, generous whitespace. Quiet and warm.

**Content structure (top to bottom):**
1. Section heading: `"Let's Talk"` — large serif, charcoal
2. Short warm body copy: `"Open to conversations about products, collaboration, and ideas."` — 2 lines, secondary text
3. **Primary CTA — Resume Download:**
   - A glass card button (~320px wide, pill shape or rounded rect)
   - Icon: small document/arrow-down icon
   - Label: `"Download Resume"` in serif
   - Subtle gradient border (peach → blush)
   - Hover: card brightens, shadow expands
4. **Contact Links row:**
   - 3–4 icon+label minimal links: Email · LinkedIn · GitHub · Twitter/X
   - Monochrome icons, text in secondary color, hover accent
5. Footer: single line, tiny text — `"© 2026 [Name] · Made with intention"`

---

## Interaction & Motion Notes (annotate on prototype)

- **Background blobs:** Slow autonomous drift animation (not triggered by scroll), very subtle — barely perceptible movement, purpose is to feel alive not distracting
- **Mouse parallax:** On Home hero, blobs respond slightly to cursor position (±15px max offset)
- **Hover states:** All interactive elements (cards, buttons, nav links) have smooth `transition: all 0.25s ease` lift/color shift
- **Page load:** Fade-in only — content appears with a simple `opacity 0→1, translateY 12px→0` over 400ms. No complex choreography.
- **Scroll transitions between sections:** Sections fade in as they enter viewport (Intersection Observer pattern)

---

## What NOT to include

- No hero background photos or portrait images
- No heavy dark mode (light warm palette only)
- No loud gradients (keep all gradients soft and low-saturation)
- No icon overload — use icons only where they add clarity
- No complex animations that distract from content
- No blog section in this prototype (can be added later)
