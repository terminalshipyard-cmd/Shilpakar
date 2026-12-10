# Shilpakar — Contemporary Nepali Craft (Showroom Hero)

First-screen production implementation of **Shilpakar**, a curated showroom and enquiry platform for contemporary Nepali craftsmanship (sculpture, architectural woodcarving, copperwork, and bespoke commissions). This is **not** an e-commerce store: there is no cart, checkout, payment flow, or stock counter.

## Tech Stack

- **Framework**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS with design tokens ported from `design/hero.html`, `next/font/google` (`Cormorant Garamond` & `Inter`)
- **Icons & Motion**: `lucide-react`, `framer-motion` (respects `prefers-reduced-motion`)
- **3D Viewer (Stage 2)**: `three`, `@react-three/fiber`, `@react-three/drei` — dynamically imported (`ssr: false`) only when activated by the user and only when a `.glb` model exists
- **Code Quality**: ESLint + Prettier

## Setup & Scripts

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other available scripts:

```bash
npm run build         # Production build
npm run start         # Serve production build
npm run lint          # ESLint check
npm run format:check  # Prettier formatting check
```

## Folder Structure

```text
├── app/
│   ├── catalogue/page.tsx      # Stub catalogue page
│   ├── commissions/page.tsx    # Stub commissions page
│   ├── globals.css             # Base styles, focus rings, reduced-motion ticker rules
│   ├── layout.tsx              # Root layout, next/font, metadata & Open Graph tags
│   └── page.tsx                # Hero showroom page (resolves local assets at build/server time)
├── components/
│   ├── hero/
│   │   ├── GeometricAccents.tsx
│   │   ├── GhostHeading.tsx    # Single <h1> with aria-hidden ghost-echo layer
│   │   ├── Hero.tsx            # 12-column responsive hero + viewer orchestration
│   │   ├── HeroSlides.tsx      # WAI-ARIA tablist with arrow-key navigation
│   │   └── NotchedCircle.tsx   # 270° gradient arc SVG
│   ├── layout/
│   │   ├── Footer.tsx          # Bottom bar with socials, pausable ticker, All Updates dialog
│   │   ├── Header.tsx          # Top navigation + focus-trapped slide-over drawer
│   │   └── PageShell.tsx       # Warm Ivory container + film-grain SVG overlay
│   └── viewer/
│       ├── SculptureViewer.tsx # Lazy-loaded R3F 3D canvas + WebGL/ErrorBoundary fallback
│       └── TiltImage.tsx       # 2.5D pointer/orientation parallax tilt view
├── data/
│   ├── site.ts                 # Centralized navigation, hero copy, ticker updates
│   └── slides.ts               # Slide definitions, gradients, verified flag, placeholder notes
├── lib/
│   ├── assets.ts               # Build/server-time image & .glb resolver (prevents 404s)
│   └── useFocusTrap.ts         # Reusable focus-trap & Escape handler for modals/drawers
├── public/
│   ├── images/
│   │   ├── placeholder-manjushri.svg     # Fallback until real photo is placed
│   │   ├── placeholder-wood-panel.svg    # Wood slide placeholder
│   │   └── placeholder-copper-vessel.svg # Copper slide placeholder
│   └── models/
│       └── .gitkeep            # Drop optional manjushri.glb here (<= 5 MB)
├── design/hero.html            # Original Stitch visual specification
├── next.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Adding Your Photo & Optional 3D Model

### 1. Manjushri Photo & Transparent Cut-Out
1. Place your original photo (untouched) at:
   - `public/images/manjushri.png` (or `public/images/manjushri.jpg`)
2. Generate a transparent background cut-out (`public/images/manjushri-cutout.webp`) using the built-in Node/`sharp` script (recommended if Python is not installed):
   ```bash
   npm install
   npm run cutout
   ```
   Or using `rembg` in Python:
   ```bash
   pip install "rembg[cpu]" pillow
   rembg i public/images/manjushri.png public/images/manjushri-cutout.webp
   ```
   - `lib/assets.ts` resolves images in this order:
     1. `public/images/manjushri-cutout.webp`
     2. `public/images/manjushri.png`
     3. `public/images/manjushri.jpg`
     4. `public/images/placeholder-manjushri.svg` (fallback if no photo exists yet)
   - If only `manjushri.png` / `.jpg` is present without the `.webp` cut-out, `TiltImage.tsx` applies `mix-blend-multiply` so a clean white background blends naturally over the notched copper circle.

### 2. Optional 3D Model (`.glb`)
1. Place a Draco-compressed `.glb` file at `public/models/manjushri.glb`.
2. **Size budget**: Keep the `.glb` under **~5 MB** so on-demand loading remains fast on international connections. If your export exceeds 5 MB, decimate geometry and compress textures (e.g., via `gltf-transform optimize` or Blender Draco export) before committing.
3. Because `lib/assets.ts` checks `public/models/manjushri.glb` at build/server time:
   - When the `.glb` is **absent**, the hero chip reads **`"Move to tilt"`** and uses Stage 1 (`TiltImage`).
   - When the `.glb` is **present**, the hero chip reads **`"Drag to rotate in 3D"`** and lazy-loads `SculptureViewer` on click, keeping the still photo as the fallback if WebGL or model loading fails.

## Pre-Publish Checklist (Required Before Launch)

- [ ] **Workshop Permission**: Confirm in writing with the creating workshop that the Manjushri photograph and piece may be displayed publicly on Shilpakar.
- [ ] **Material Verification**: Confirm the exact material of the Manjushri piece. Note: `design/hero.html` referred to it as *gilt-bronze* in alt text while placing it on the *Stone* slide. The provided photo appears to show cast metal (gilt-bronze with turquoise and coral inlay); once confirmed, update `data/slides.ts` (`verified: true`) and move the piece to the Copper / Metalwork slide if it is metal.
- [ ] **Export & Cultural Heritage Permits**: Verify whether international export of religious or cultural statues from Nepal requires additional permits, Department of Archaeology clearance, or age/provenance certification.
- [ ] **Logistics & Inspection Claim**: Verify `"Made to order · Inspected in Nepal before export"` in `data/site.ts` reflects the actual operational workflow before removing the preview disclaimer.
- [ ] **Replace Placeholder Visuals & Copy**: Replace `placeholder-wood-panel.svg`, `placeholder-copper-vessel.svg`, sample ticker updates, and `"Sample content for design preview"` once studio photography and live workshop updates are ready.
- [ ] **Lighthouse & Responsive Check**: Run a production build (`npm run build && npm run start`) and verify Lighthouse scores (Performance 90+, Accessibility 100, SEO 100) across desktop (`1440px`), tablet (`820px`), and mobile (`390px`).
