```markdown
# Design System Document: High-End Commerce Editorial

## 1. Overview & Creative North Star

### Creative North Star: "The Digital Curator"
This design system moves away from the "utility-only" aesthetic of traditional e-commerce. Instead, it adopts the persona of a high-end editorial publication—think *Vogue* meets *Monocle*. The system is designed to feel authoritative, premium, and intentional.

To break the "template" look, we employ **Intentional Asymmetry** and **Tonal Depth**. While the underlying grid is logical, the visual layer uses overlapping elements (e.g., product images breaking the bounds of their containers) and high-contrast typography scales to guide the eye. We are not just showing a list of goods; we are curating an experience.

---

## 2. Colors

The palette is anchored by a sophisticated `primary` red, supported by a rich range of neutrals that provide the "canvas" for brand-specific partner content.

### Core Tokens
- **Primary:** `#b90014` (The authoritative brand mark)
- **Primary Container:** `#e31b23` (Used for high-action CTAs)
- **Surface:** `#f9f9f9` (The base "paper" of the app)
- **Surface Container Lowest:** `#ffffff` (For elevated cards/content)
- **Surface Container High:** `#e8e8e8` (For secondary sectioning)

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. They create visual noise and "trap" the content. Boundaries must be defined solely through background color shifts. A `surface-container-low` section sitting on a `surface` background is sufficient to communicate a change in context.

### The "Glass & Gradient" Rule
Floating elements (like bottom navigation or modal overlays) should utilize **Glassmorphism**. 
- **Token Usage:** Use a semi-transparent version of `surface-container-lowest` (85% opacity) with a `20px` backdrop-blur. 
- **Signature Gradients:** For primary buttons and hero banners, use a subtle linear gradient from `primary` to `primary-container` at a 135-degree angle. This adds a "lithographic" depth that flat hex codes lack.

---

## 3. Typography

We use **Inter** as our typographic workhorse, but we treat it with editorial discipline.

- **Display (Large/Medium):** Reserved for major promotional moments. Use tight letter-spacing (-0.02em) to create a bold, "headline" feel.
- **Headline (Small):** Used for "Brand recommendation" sections. It conveys authority without shouting.
- **Title (Medium/Small):** For product names and card headers. These should always be high-contrast (`on-surface`).
- **Body (Medium/Small):** Optimized for readability. Use `secondary` (`#5e5e5e`) for secondary body text to create a clear visual hierarchy against titles.
- **Label:** Small, all-caps or high-weight tracking for metadata (e.g., "SIGN-IN" badges).

The hierarchy is built on the "Scale of Significance." If everything is bold, nothing is bold. Use `display-sm` for hero numbers and `body-sm` for legal/secondary info to create a "rhythmic" page flow.

---

## 4. Elevation & Depth

We reject the "drop shadow" of 2014. Depth in this system is achieved through **Tonal Layering**.

### The Layering Principle
Stacking tiers creates natural elevation. 
- **Level 0:** `surface` (Background)
- **Level 1:** `surface-container-low` (Content groupings)
- **Level 2:** `surface-container-lowest` (Active cards/Interaction points)

### Ambient Shadows
When an element must float (e.g., the "Sign-in" card or floating action buttons), use "Ambient Shadows":
- **Blur:** 24px to 40px
- **Opacity:** 4% - 6%
- **Color:** A tinted version of `on-surface` (`#1a1c1c`). This mimics how light interacts with premium paper.

### The "Ghost Border" Fallback
If accessibility requirements demand a border, use the **Ghost Border**: `outline-variant` (`#e7bdb8`) at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`primary` to `primary-container`), `xl` (1.5rem) roundedness. No border.
- **Secondary:** `surface-container-highest` background with `on-surface` text.
- **Tertiary:** No background. Bold `primary` text.

### Cards & Lists
- **Rule:** Absolute prohibition of divider lines.
- **Separation:** Use `spacing-lg` (vertical white space) or a shift from `surface` to `surface-container-low`.
- **Corner Radius:** `lg` (1.0rem) for standard cards; `xl` (1.5rem) for hero banners.

### Category Icons
Icons should be housed in `md` (0.75rem) rounded containers with a `surface-container-low` background. Use pictorial, high-fidelity imagery for a "boutique" feel rather than generic glyphs.

### Bottom Navigation
A glassmorphic bar using `surface-container-lowest` at 90% opacity. Active states use `primary` color for the icon and a `label-md` for text. The "active" indicator should be a subtle tonal shift, not a heavy bar.

---

## 6. Do's and Don'ts

### Do
- **Do** use generous white space. If you think there’s enough, add 8px more.
- **Do** let brand colors (Starbucks Green, etc.) shine within their own containers; the rest of the UI stays neutral to avoid clashing.
- **Do** use `display-sm` for "Sales" or "Promotions" to create an editorial impact.

### Don't
- **Don't** use black (`#000000`). Use `on-surface` (`#1a1c1c`) for a softer, premium feel.
- **Don't** use 1px solid borders to separate list items. Use white space.
- **Don't** use "Default" blue for links. Everything interactive is `primary` red or `secondary` grey.
- **Don't** cram icons. Let them breathe within their `surface-container` housings.

---
*Director's Note: This system is a living entity. When in doubt, ask: "Does this feel like an app, or does it feel like a concierge?" Aim for the latter.*```