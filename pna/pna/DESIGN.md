# Design System — Prashidhda & Associates

Extracted from `stitch-export.html` (Google Stitch export).

---

## 1. Color Palette (Material You / M3 tokens)

| Token | Hex Value | Usage |
|---|---|---|
| `primary` | `#00254c` | Nav text, headings, primary actions |
| `on-primary` | `#ffffff` | Text/icons on primary surfaces |
| `primary-container` | `#0f3b6c` | Dark blue accent, footer icon bg |
| `on-primary-container` | `#83a6de` | Light blue text on dark bg |
| `secondary` | `#954a00` | Accent orange-brown; tag text, links |
| `on-secondary` | `#ffffff` | Text on secondary bg |
| `secondary-container` | `#fd933f` | **Primary CTA button bg** (orange) |
| `on-secondary-container` | `#693300` | Text on secondary-container |
| `secondary-fixed-dim` | `#ffb785` | Footer subtext, CTA badge text |
| `tertiary` | `#002549` | — |
| `on-tertiary` | `#ffffff` | — |
| `tertiary-container` | `#003b6f` | — |
| `on-tertiary-container` | `#7ca7e2` | Footer pipe divider |
| `background` | `#faf8ff` | — |
| `on-background` | `#131b2e` | — |
| `surface` | `#faf8ff` | Main page background |
| `on-surface` | `#131b2e` | Default body text |
| `on-surface-variant` | `#43474f` | Muted body text, secondary labels |
| `surface-bright` | `#faf8ff` | Hero section bg |
| `surface-container-lowest` | `#ffffff` | Card backgrounds |
| `surface-container-low` | `#f2f3ff` | Subtle section bg |
| `surface-container` | `#eaedff` | — |
| `surface-container-high` | `#e2e7ff` | Trust badge bg |
| `surface-container-highest` | `#dae2fd` | — |
| `outline` | `#737780` | Borders, icon muted |
| `outline-variant` | `#c3c6d0` | Dividers, subtle borders |
| `error` | `#ba1a1a` | Flash Alert tags |
| `on-error` | `#ffffff` | — |

### Hero Stats Card Custom Accents (on `#094896` bg)
- 31+ Years → `#3cd070` (green)
- 200+ Clients → `#38bdf8` (sky blue)
- 52+ Accountants → `#34d399` (emerald)

---

## 2. Typography

- **Headings / Display** → `Playfair Display` (wght 100–900)
- **Body / Labels / Titles** → `Plus Jakarta Sans` (wght 100–900)
- **Icons** → `Material Symbols Outlined`

### Type Scale

| Token | Size | Line Height | Letter Spacing | Weight |
|---|---|---|---|---|
| `display-lg` | 56px | 64px | -0.02em | 700 |
| `display-lg-mobile` | 36px | 44px | -0.01em | 700 |
| `headline-xl` | 40px | 48px | -0.015em | 600 |
| `headline-xl-mobile` | 28px | 36px | — | 600 |
| `headline-lg` | 32px | 40px | — | 600 |
| `headline-lg-mobile` | 24px | 32px | — | 600 |
| `headline-md` | 24px | 32px | — | 600 |
| `headline-sm` | 20px | 28px | — | 600 |
| `title-lg` | 18px | 26px | — | 600 |
| `title-md` | 16px | 24px | — | 600 |
| `body-lg` | 18px | 28px | — | 400 |
| `body-md` | 15px | 24px | — | 400 |
| `body-sm` | 13px | 20px | — | 400 |
| `label-md` | 12px | 16px | +0.04em | 600 |
| `stat-display` | 36px | 44px | -0.03em | 700 |

---

## 3. Spacing Scale

| Token | Value |
|---|---|
| `space-xs` | 0.25rem (4px) |
| `space-sm` | 0.5rem (8px) |
| `space-md` | 1rem (16px) |
| `space-lg` | 1.5rem (24px) |
| `space-xl` | 2.5rem (40px) |
| `gutter-sm` | 1rem (16px) |
| `gutter` | 1.5rem (24px) |
| `gutter-lg` | 2rem (32px) |
| `margin-sm` | 1rem (16px) |
| `margin` | 1.5rem (24px) |
| `margin-lg` | 4rem (64px) |

---

## 4. Border Radius Scale

| Token | Value |
|---|---|
| `DEFAULT` | 0.25rem (4px) |
| `lg` | 0.5rem (8px) |
| `xl` | 0.75rem (12px) |
| `full` | 9999px |
| `2xl` (built-in) | 1rem (16px) |
| `3xl` (built-in) | 1.5rem (24px) |

---

## 5. Material Symbols — Icon Catalog

| Icon | Location |
|---|---|
| `expand_more` | Nav dropdown (rotates 180° on hover) |
| `search` | Header search button |
| `arrow_forward` | CTA buttons, service cards |
| `person` | Header avatar |
| `star` | Google rating (FILL=1) |
| `corporate_fare` | Hero client proof |
| `calendar_today` | News row date / Final CTA |
| `download` | News row PDF |
| `picture_as_pdf` | News thumbnail filesize |
| `groups` | Newsletter thumbnail |
| `campaign` | Flash alert thumbnail |
| `account_balance` | Monetary policy / footer logo |
| `balance` | About pillar + Services |
| `security` | About pillar |
| `partner_exchange` | About pillar |
| `public` | About pillar + Services |
| `receipt_long` | Services (GST) |
| `manage_search` | Services (Forensic) |
| `handshake` | Services (M&A) |
| `shield_person` | Services (Wealth) |
| `phone_in_talk` | CTA Banner |
| `lock` | Final CTA |
| `call` | Footer |
| `mail` | Footer |
| `location_on` | Footer |
| `schedule` | Footer hours |

---

## 6. Layout Conventions

- **Max width**: `max-w-[1380px] mx-auto`
- **Horizontal padding**: `px-margin-sm md:px-margin lg:px-margin-lg` (16/24/64px)
- **Header**: `h-20` fixed + backdrop-blur
- **Grid**: 12-column for hero/about, 3-column for services
- **Section py**: `py-space-xl lg:py-24`

---

## 7. Shadow Conventions

| Usage | Class |
|---|---|
| Header | `shadow-[0_1px_8px_rgba(0,37,76,0.06)]` |
| Cards hover | `shadow-sm hover:shadow-md` |
| About card | `shadow-lg` |
| CTA buttons | `shadow-md / shadow-lg` |
| Glow accents | `opacity-40 blur-3xl` absolute divs |

---

## 8. Animation Tokens

| Element | Effect |
|---|---|
| Nav dropdown chevron | `transition-transform duration-200 group-hover:rotate-180` |
| CTA buttons | `transform hover:-translate-y-0.5` |
| Nav dropdown | `hidden group-hover:block` |
| Hero badge | `animate-pulse` orange dot |
| Service card icons | `group-hover:bg-primary group-hover:text-on-primary` |
