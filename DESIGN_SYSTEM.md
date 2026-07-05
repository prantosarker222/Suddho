# SHUDDHO (শুদ্ধ) — PREMIUM UI/UX DESIGN SYSTEM & BLUEPRINT
## "Absolute Purity, Untainted Essence, Flawless Execution"

---

## 1. PHILOSOPHICAL FOUNDATION

**শুদ্ধ** transcends e-commerce. It embodies:
- **Purity**: Zero compromises on ingredients, presentation, or user experience
- **Clarity**: Clinical precision meets organic warmth
- **Global Standard**: Ultra-luxury D2C benchmarks (Aesop, Apple, Kama Ayurveda)
- **Bengali Pride**: Modern, confident, culturally grounded

The interface must feel like a **high-end interactive Web-App**, not a generic store. Every micro-interaction whispers premium intent.

---

## 2. DESIGN SYSTEM SPECIFICATIONS

### 2.1 TYPOGRAPHY HIERARCHY
**Primary Font**: Google Font "Hind Siliguri" (400, 500, 600, 700 weights)
- **Headings (H1)**: 48px, 600 weight, -0.02em letter-spacing
- **Headings (H2)**: 36px, 600 weight, -0.01em letter-spacing
- **Headings (H3)**: 28px, 500 weight, -0.005em letter-spacing
- **Body (Primary)**: 16px, 400 weight, 1.6 line-height, 0em letter-spacing
- **Body (Secondary)**: 14px, 400 weight, 1.5 line-height
- **Labels & CTAs**: 13px, 600 weight, 0.05em letter-spacing (uppercase variants)
- **Micro-copy**: 12px, 400 weight, italic for contextual hints

### 2.2 COLOR PALETTE

| Purpose | Color | Hex | RGB | Usage |
|---------|-------|-----|-----|-------|
| Canvas/Background | Arctic Snow | #FFFFFF | 255,255,255 | Primary surfaces |
| Canvas/Background | Soft Cream | #F9F6F0 | 249,246,240 | Secondary surfaces, subtle depth |
| Canvas/Background | Cloud Gray | #F3F1ED | 243,241,237 | Tertiary hover states |
| Identity/Primary | Imperial Deep Forest | #1E3F20 | 30,63,32 | Headers, primary CTAs, trust elements |
| Accent/Energy | Burnished Gold/Terracotta | #C07A45 | 192,122,69 | Secondary CTAs, highlights, interactive states |
| Functional/Success | Organic Green | #4CAF50 | 76,175,80 | Order confirmation, positive states |
| Functional/Warning | Warm Amber | #F59E0B | 245,158,11 | Limited stock warnings, alerts |
| Functional/Error | Muted Red | #D32F2F | 211,47,47 | Error states, critical alerts |
| Semantic/Text | Deep Charcoal | #2C2C2C | 44,44,44 | Primary body text |
| Semantic/Text | Medium Gray | #6B7280 | 107,114,128 | Secondary text, meta data |
| Semantic/Text | Light Gray | #9CA3AF | 156,163,175 | Disabled, tertiary text |

### 2.3 SHADOW & DEPTH SYSTEM (Glassmorphism)

```css
/* Micro-shadow: Subtle elevation for small components */
box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.04), 
            0px 1px 2px rgba(0, 0, 0, 0.06);

/* Soft-shadow: Cards, product containers */
box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.06), 
            0px 2px 4px rgba(0, 0, 0, 0.04);

/* Medium-shadow: Modals, elevated sections */
box-shadow: 0px 8px 24px rgba(0, 0, 0, 0.08), 
            0px 4px 8px rgba(0, 0, 0, 0.06);

/* Premium-shadow: Hero sections, floating cards */
box-shadow: 0px 16px 48px rgba(0, 0, 0, 0.1), 
            0px 8px 16px rgba(0, 0, 0, 0.08);

/* Glassmorphism overlay */
backdrop-filter: blur(20px);
background: rgba(255, 255, 255, 0.7);
border: 1px solid rgba(255, 255, 255, 0.8);
```

### 2.4 SPACING & GRID SYSTEM
- **Base Unit**: 8px (multiples: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96)
- **Grid**: 12-column responsive grid
  - Desktop: 12 columns, 1rem gap
  - Tablet: 8 columns, 1rem gap
  - Mobile: 4 columns, 0.75rem gap

### 2.5 BORDER & RADIUS
- **Micro-radius**: 2px (fine lines, subtle separators)
- **Small-radius**: 6px (buttons, badges, small cards)
- **Medium-radius**: 12px (product cards, form fields)
- **Large-radius**: 20px (hero sections, large modals)
- **Full-radius**: 9999px (pills, circular elements)

### 2.6 ANIMATION & TRANSITION LIBRARY

| Effect | Duration | Easing | Usage |
|--------|----------|--------|-------|
| Fade | 200ms | ease-in-out | Page transitions, opacity changes |
| Slide | 300ms | cubic-bezier(0.34, 1.56, 0.64, 1) | Hero slider, modal entry |
| Bounce | 400ms | cubic-bezier(0.68, -0.55, 0.265, 1.55) | Button press, playful micro-actions |
| Smooth Scale | 250ms | cubic-bezier(0.4, 0, 0.2, 1) | Card hover, zoom interactions |
| Gentle Blur | 350ms | ease-out | Backdrop filter activation |

---

## 3. COMPONENT DESIGN LANGUAGE

### 3.1 BUTTONS & CTAs
- **Primary Button** (Deep Forest + Burnished Gold on hover)
  - Padding: 14px 28px
  - Border-radius: 6px
  - Font: 13px, 600 weight, uppercase
  - Transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1)
  - Hover: Scale 1.02, shadow-medium
  - Active: Scale 0.98

- **Secondary Button** (Border, minimal)
  - Border: 2px solid #1E3F20
  - Background: transparent
  - Hover: Background #F9F6F0, scale 1.02

- **Ghost Button** (Text-only, premium feel)
  - Text: #C07A45
  - Hover: Text #1E3F20, text-decoration: underline

### 3.2 CARDS & CONTAINERS
- **Product Card**: 
  - Width: 280px (desktop grid)
  - Border-radius: 12px
  - Background: #FFFFFF
  - Shadow: soft-shadow
  - Hover: Scale 1.04, shadow-medium, transition 300ms
  - Image aspect: 1:1 (square, crisp product photography)

- **Feature Card** (Trust badges, philosophy):
  - Glassmorphism styling
  - Backdrop-filter: blur(20px)
  - Background: rgba(255, 255, 255, 0.7)
  - Border: 1px solid rgba(255, 255, 255, 0.8)
  - Padding: 24px
  - Border-radius: 20px

### 3.3 FORMS & INPUTS
- **Input Field**:
  - Background: #F9F6F0
  - Border: 1px solid #E5E1D8
  - Padding: 12px 16px
  - Font-size: 14px
  - Border-radius: 6px
  - Focus: Border #1E3F20, outline none, shadow-micro
  - Placeholder: #9CA3AF

### 3.4 LOADING & FEEDBACK STATES
- **Skeleton Loaders**: Pulsing animation (opacity 0.5 → 1 → 0.5, 2s infinite)
- **Success Toast**: Organic Green background, white text, auto-dismiss 3s
- **Error Toast**: Muted Red background, white text, persistent with close button

---

## 4. PAGE STRUCTURE & LAYOUT ARCHITECTURE

### 4.1 RESPONSIVE BREAKPOINTS
- **Mobile**: 320px – 767px
- **Tablet**: 768px – 1024px
- **Desktop**: 1025px – 1440px
- **Ultra-wide**: 1441px+

---

## 5. MICRO-INTERACTIONS & ANIMATIONS

### 5.1 Page Load
- Hero section fades in (200ms ease-out)
- Text elements slide up with staggered delay (100ms between)
- Product cards fade and scale in on scroll (Intersection Observer)

### 5.2 Hover States
- **Product Cards**: Scale 1.04, shadow elevates, subtle blur on image overlay
- **CTAs**: Color shift Deep Forest ↔ Burnished Gold, scale 1.02
- **Links**: Underline animation (width: 0 → 100%, 250ms)

### 5.3 Scroll Interactions
- Hero slider auto-scrolls every 6s with manual controls
- Product grid images parallax at 0.5x scroll speed
- Sticky header reveals on scroll down, hides on scroll up
- Infinite scroll trigger at 80% viewport height

### 5.4 Form Interactions
- Input focus: Border color shift + inner glow (box-shadow: inset 0 0 4px rgba(30, 63, 32, 0.1))
- Checkbox/Radio: Scale + color fill animation (200ms)
- Submit button: Loading spinner replaces text, button disabled state

---

## 6. ACCESSIBILITY & PERFORMANCE

### 6.1 A11y Requirements
- WCAG 2.1 AA compliance
- Color contrast ratios: 4.5:1 (text), 3:1 (graphics)
- Semantic HTML (nav, article, section, aside)
- ARIA labels for interactive components
- Keyboard navigation (Tab, Enter, Escape)
- Focus management on modals & overlays

### 6.2 Performance Targets
- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Product images**: Lazy-loaded via Intersection Observer
- **Infinite scroll**: Virtual scrolling for 100-item catalog

---

## 7. BUSINESS LOGIC & UX INTEGRATION

### 7.1 "Secure My Share" / Pre-Order Model
Each product display includes:
- **Dynamic batch counter**: "Next batch ships: June 28, 2026 | 47 shares secured"
- **Urgency badge**: "Only 12 shares remaining" (if < 20% stock)
- **Direct CTA**: "Secure My Share" button (replaces "Add to Cart")
- **Order preview**: Mini-modal showing batch timeline & shipping details

### 7.2 Product Grid Smart Loading
- **Initial load**: 20 hero products visible
- **Lazy load**: Remaining 80 products load via AJAX/Intersection Observer
- **Categories filter**: Click category → Filter API call → Grid updates
- **Search**: Real-time search across 100 products, prioritizes hero products

---

## 8. MOBILE-FIRST RESPONSIVE STRATEGY

### Desktop (1025px+)
- Hero slider: 6-column image grid, text overlay
- Product grid: 4 columns, 280px cards
- Navbar: Horizontal sticky header with category dropdown
- Glassmorphism cards: Fully visible with backdrop-filter

### Tablet (768px – 1024px)
- Hero slider: 4-column image, larger text overlay
- Product grid: 3 columns, 240px cards
- Navbar: Hamburger menu, sticky top
- Glassmorphism: Reduced blur effect (10px) for performance

### Mobile (320px – 767px)
- Hero slider: Full-bleed, stack text bottom
- Product grid: 2 columns, 160px cards (stack to 1 col for 320px)
- Navbar: Full-screen drawer on hamburger
- Feature cards: Stack vertically, full width
- CTAs: Full-width, 48px minimum touch target

---

## 9. CONTENT GUIDELINES

### 9.1 Hero Slide Copy (Bengali + English)
- **Line 1**: Bengali headline (aspirational, sensory)
- **Line 2**: English subheading (product benefit, global tone)
- **CTA**: "Secure My Share" or "Pre-Order Now"

**Example**:
```
শতভাগ খাঁটি সজনে পাতা গুঁড়ো
Pure Moringa Leaf Powder | No fillers, No preservatives

[SECURE MY SHARE]
```

### 9.2 Product Card Copy
- **Name**: Product name (English + Bengali)
- **Price**: Consistent, right-aligned (৳ or $)
- **Badge**: "Solar-dried", "Export-grade", "New", "Limited"
- **CTA**: "Secure My Share" with batch info
- **Trust marker**: "Tested for purity"

---

## 10. DESIGN TOKENS (CSS VARIABLES)

```css
:root {
  /* Colors */
  --color-white: #FFFFFF;
  --color-cream: #F9F6F0;
  --color-gray-light: #F3F1ED;
  --color-gray-med: #9CA3AF;
  --color-gray-dark: #6B7280;
  --color-text: #2C2C2C;
  --color-primary: #1E3F20;
  --color-accent: #C07A45;
  --color-success: #4CAF50;
  --color-warning: #F59E0B;
  --color-error: #D32F2F;

  /* Typography */
  --font-family: 'Hind Siliguri', sans-serif;
  --font-size-h1: 48px;
  --font-size-h2: 36px;
  --font-size-h3: 28px;
  --font-size-body: 16px;
  --font-size-small: 14px;
  --font-size-xs: 12px;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;

  /* Shadows */
  --shadow-micro: 0px 2px 8px rgba(0, 0, 0, 0.04), 0px 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-soft: 0px 4px 12px rgba(0, 0, 0, 0.06), 0px 2px 4px rgba(0, 0, 0, 0.04);
  --shadow-medium: 0px 8px 24px rgba(0, 0, 0, 0.08), 0px 4px 8px rgba(0, 0, 0, 0.06);
  --shadow-premium: 0px 16px 48px rgba(0, 0, 0, 0.1), 0px 8px 16px rgba(0, 0, 0, 0.08);

  /* Borders */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-full: 9999px;

  /* Transitions */
  --transition-fast: 200ms ease-in-out;
  --transition-normal: 300ms cubic-bezier(0.34, 1.56, 0.64, 1);
  --transition-slow: 400ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

This design system ensures **consistency, premium feel, and optimal user experience** across all devices and interaction states.
