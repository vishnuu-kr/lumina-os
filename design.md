# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

-----

**Project:** Lumina OS
**Generated:** 2026-04-15
**Category:** Luxury/Premium SaaS (Spatial UI)
**Agency:** Foundree

-----

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#020205` | `--color-primary` |
| Secondary | `#18181B` | `--color-secondary` |
| CTA/Accent | `#6366F1` | `--color-cta` |
| Background | `#000000` | `--color-background` |
| Text | `#FAFAFA` | `--color-text` |

**Color Notes:** True Black background for infinite depth, Electric Indigo for spatial highlights.

### Typography

  - **Heading Font:** Space Grotesk
  - **Body Font:** Inter
  - **Mood:** spatial, premium, engineer-chic, minimalist, high-fidelity
  - **Google Fonts:** [Space Grotesk + Inter](https://www.google.com/search?q=https://fonts.google.com/share%3Fselection.family%3DInter:wght%40300%3B400%3B500%3B600%7CSpace%2BGrotesk:wght%40400%3B500%3B600%3B700)

**CSS Import:**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Spatial card padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero depth padding |

### Shadow Depths (Spatial Context)

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 4px 24px rgba(99, 102, 241, 0.05)` | Subtle ambient glow |
| `--shadow-md` | `0 20px 40px rgba(0, 0, 0, 0.4)` | Floating bento cards |
| `--shadow-lg` | `0 40px 80px rgba(0, 0, 0, 0.6)` | Modals, active spatial windows |
| `--shadow-xl` | `0 50px 100px rgba(99, 102, 241, 0.15)` | Hero 3D window |

-----

## Component Specs

### Buttons

```css
/* Primary Button (Shimmer/Glow) */
.btn-primary {
  background: rgba(99, 102, 241, 0.1);
  color: #FAFAFA;
  padding: 12px 24px;
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 12px;
  font-weight: 500;
  backdrop-filter: blur(12px);
  box-shadow: inset 0 0 20px rgba(99, 102, 241, 0.1);
  transition: all 300ms cubic-bezier(0.23, 1, 0.32, 1);
  cursor: pointer;
}

.btn-primary:hover {
  background: rgba(99, 102, 241, 0.2);
  border-color: rgba(99, 102, 241, 0.6);
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 10px 20px rgba(99, 102, 241, 0.2), inset 0 0 20px rgba(99, 102, 241, 0.2);
}

/* Secondary Button (Frosted) */
.btn-secondary {
  background: rgba(255, 255, 255, 0.03);
  color: #FAFAFA;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 500;
  backdrop-filter: blur(12px);
  transition: all 300ms ease;
  cursor: pointer;
}
```

### Cards (Glassmorphism Bento)

```css
.card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 32px;
  backdrop-filter: blur(40px) saturate(180%);
  box-shadow: var(--shadow-md);
  transition: all 400ms cubic-bezier(0.25, 1, 0.5, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%);
  pointer-events: none;
}

.card:hover {
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: var(--shadow-lg);
  transform: translateZ(20px) translateY(-4px);
}
```

### Inputs

```css
.input {
  background: rgba(255, 255, 255, 0.03);
  padding: 16px 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  font-size: 16px;
  color: #FAFAFA;
  backdrop-filter: blur(12px);
  transition: all 300ms ease;
}

.input:focus {
  border-color: #6366F1;
  background: rgba(255, 255, 255, 0.05);
  outline: none;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}
```

### Modals (Spatial Overlay)

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(20px) saturate(150%);
}

.modal {
  background: rgba(18, 18, 20, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 40px;
  box-shadow: var(--shadow-xl);
  max-width: 600px;
  width: 90%;
  backdrop-filter: blur(40px);
}
```

-----

## Style Guidelines

**Style:** Liquid Glass (Spatial)

**Keywords:** Flowing glass, spatial UI, morphing, smooth transitions, fluid effects, translucent, animated blur, high-fidelity 3D, depth-scrolling.

**Best For:** Premium SaaS, advanced developer tools, AI dashboards, technical showcases.

**Key Effects:** Distance-based blur (depth of field on scroll), parallax tilting on hover, spring physics for movement, subtle rim lighting on borders.

### Page Pattern

**Pattern Name:** Minimal Single Column (The "Infinite Canvas")

  - **Conversion Strategy:** Visuals first. Prove the premium value through interaction. Let the user "play" with the 3D elements before asking for a signup.
  - **CTA Placement:** Hero center, and a final immersive footer.
  - **Section Order:** 1. The "Vision" Hero (Interactive 3D Window)
    2\. Bento Feature Grid (Spatial capabilities)
    3\. The Engine/Stack (Technical flex for developers)
    4\. Immersive Footer/CTA

-----

## Anti-Patterns (Do NOT Use)

  - ❌ Cheap visuals
  - ❌ Fast animations (Everything must use smooth spring physics, 400-600ms)

### Additional Forbidden Patterns

  - ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
  - ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
  - ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout; use 3D transforms (`translateZ`) or box-shadows instead.
  - ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio against the dark background.
  - ❌ **Instant state changes** — Always use transitions (300-600ms)
  - ❌ **Invisible focus states** — Focus states must be visible for a11y

-----

## Pre-Delivery Checklist

Before delivering any UI code, verify:

  - [ ] No emojis used as icons (use SVG instead)
  - [ ] All icons from consistent icon set (Heroicons/Lucide)
  - [ ] `cursor-pointer` on all clickable elements
  - [ ] Hover states with smooth transitions (400-600ms spring curves)
  - [ ] Dark mode: text contrast 4.5:1 minimum
  - [ ] Focus states visible for keyboard navigation
  - [ ] `prefers-reduced-motion` respected (fallback to static glassmorphism without 3D rotation)
  - [ ] Responsive: 375px, 768px, 1024px, 1440px
  - [ ] No content hidden behind fixed navbars (use dynamic blur nav)
  - [ ] No horizontal scroll on mobile



```python?code_reference&code_event_index=2
content = """# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Lumina OS
**Generated:** 2026-04-15
**Category:** Luxury/Premium SaaS (Spatial UI)
**Agency:** Foundree

---

## Global Rules

### Color Palette

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#020205` | `--color-primary` |
| Secondary | `#18181B` | `--color-secondary` |
| CTA/Accent | `#6366F1` | `--color-cta` |
| Background | `#000000` | `--color-background` |
| Text | `#FAFAFA` | `--color-text` |

**Color Notes:** True Black background for infinite depth, Electric Indigo for spatial highlights.

### Typography

- **Heading Font:** Space Grotesk
- **Body Font:** Inter
- **Mood:** spatial, premium, engineer-chic, minimalist, high-fidelity
- **Google Fonts:** [Space Grotesk + Inter](https://fonts.google.com/share?selection.family=Inter:wght@300;400;500;600|Space+Grotesk:wght@400;500;600;700)

**CSS Import:**
```css
@import url('[https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap](https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap)');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Spatial card padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero depth padding |

### Shadow Depths (Spatial Context)

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 4px 24px rgba(99, 102, 241, 0.05)` | Subtle ambient glow |
| `--shadow-md` | `0 20px 40px rgba(0, 0, 0, 0.4)` | Floating bento cards |
| `--shadow-lg` | `0 40px 80px rgba(0, 0, 0, 0.6)` | Modals, active spatial windows |
| `--shadow-xl` | `0 50px 100px rgba(99, 102, 241, 0.15)` | Hero 3D window |

---

## Component Specs

### Buttons

```css
/* Primary Button (Shimmer/Glow) */
.btn-primary {
  background: rgba(99, 102, 241, 0.1);
  color: #FAFAFA;
  padding: 12px 24px;
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 12px;
  font-weight: 500;
  backdrop-filter: blur(12px);
  box-shadow: inset 0 0 20px rgba(99, 102, 241, 0.1);
  transition: all 300ms cubic-bezier(0.23, 1, 0.32, 1);
  cursor: pointer;
}

.btn-primary:hover {
  background: rgba(99, 102, 241, 0.2);
  border-color: rgba(99, 102, 241, 0.6);
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 10px 20px rgba(99, 102, 241, 0.2), inset 0 0 20px rgba(99, 102, 241, 0.2);
}

/* Secondary Button (Frosted) */
.btn-secondary {
  background: rgba(255, 255, 255, 0.03);
  color: #FAFAFA;
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 500;
  backdrop-filter: blur(12px);
  transition: all 300ms ease;
  cursor: pointer;
}
```

### Cards (Glassmorphism Bento)

```css
.card {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 24px;
  padding: 32px;
  backdrop-filter: blur(40px) saturate(180%);
  box-shadow: var(--shadow-md);
  transition: all 400ms cubic-bezier(0.25, 1, 0.5, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%);
  pointer-events: none;
}

.card:hover {
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: var(--shadow-lg);
  transform: translateZ(20px) translateY(-4px);
}
```

### Inputs

```css
.input {
  background: rgba(255, 255, 255, 0.03);
  padding: 16px 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  font-size: 16px;
  color: #FAFAFA;
  backdrop-filter: blur(12px);
  transition: all 300ms ease;
}

.input:focus {
  border-color: #6366F1;
  background: rgba(255, 255, 255, 0.05);
  outline: none;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
}
```

### Modals (Spatial Overlay)

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(20px) saturate(150%);
}

.modal {
  background: rgba(18, 18, 20, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 40px;
  box-shadow: var(--shadow-xl);
  max-width: 600px;
  width: 90%;
  backdrop-filter: blur(40px);
}
```

---

## Style Guidelines

**Style:** Liquid Glass (Spatial)

**Keywords:** Flowing glass, spatial UI, morphing, smooth transitions, fluid effects, translucent, animated blur, high-fidelity 3D, depth-scrolling.

**Best For:** Premium SaaS, advanced developer tools, AI dashboards, technical showcases.

**Key Effects:** Distance-based blur (depth of field on scroll), parallax tilting on hover, spring physics for movement, subtle rim lighting on borders.

### Page Pattern

**Pattern Name:** Minimal Single Column (The "Infinite Canvas")

- **Conversion Strategy:** Visuals first. Prove the premium value through interaction. Let the user "play" with the 3D elements before asking for a signup.
- **CTA Placement:** Hero center, and a final immersive footer.
- **Section Order:** 1. The "Vision" Hero (Interactive 3D Window)
  2. Bento Feature Grid (Spatial capabilities)
  3. The Engine/Stack (Technical flex for developers)
  4. Immersive Footer/CTA

---

## Anti-Patterns (Do NOT Use)

- ❌ Cheap visuals
- ❌ Fast animations (Everything must use smooth spring physics, 400-600ms)

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout; use 3D transforms (`translateZ`) or box-shadows instead.
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio against the dark background.
- ❌ **Instant state changes** — Always use transitions (300-600ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (400-600ms spring curves)
- [ ] Dark mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected (fallback to static glassmorphism without 3D rotation)
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars (use dynamic blur nav)
- [ ] No horizontal scroll on mobile
"""
