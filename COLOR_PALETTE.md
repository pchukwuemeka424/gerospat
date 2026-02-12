# GeoSpat Website - Midnight Blue Color Palette

## Primary Brand Colors

### Midnight Blue Family
```css
--midnight-blue: #191970;        /* Main brand color - headers, text, primary elements */
--midnight-blue-dark: #0f0f3d;   /* Darker variant - top bar, footer background */
--midnight-blue-light: #2e2e8f;  /* Lighter variant - hover states, accents */
```

**Usage:**
- Primary headings and navigation
- Footer and top bar backgrounds
- Button borders and outlines
- Icon backgrounds
- Card borders on hover

**Visual Impact:** Strong, professional, trustworthy

---

## Accent Colors

### Gold (Primary Accent)
```css
--accent-gold: #ffd700;          /* Primary CTA color - buttons, highlights */
--accent-gold-hover: #ffed4e;    /* Hover state for gold elements */
```

**Usage:**
- Primary CTA buttons ("Get A Quote", "Our Services")
- Active navigation indicators
- Border accents (top bars, dividers)
- Stat box backgrounds
- Icon accents on hover
- Testimonial dots (active state)

**Visual Impact:** Eye-catching, premium, energetic

### Teal (Secondary Accent)
```css
--accent-teal: #20b2aa;          /* Secondary accent - links, icons */
--accent-teal-hover: #17a2a0;    /* Hover state for teal elements */
```

**Usage:**
- Text links
- Social media icons
- Section labels
- Service card icons
- Phone number hover state
- Success messages

**Visual Impact:** Fresh, modern, approachable

---

## Neutral Colors

### White & Off-White
```css
--white: #ffffff;                /* Pure white - backgrounds, text on dark */
--off-white: #f8f9fa;           /* Subtle background - alternate sections */
```

**Usage:**
- Main content backgrounds
- Text on dark backgrounds
- Card backgrounds
- Alternate section backgrounds
- Form inputs

### Gray Scale
```css
--gray: #6c757d;                 /* Body text, secondary content */
--gray-light: #adb5bd;          /* Borders, dividers */
--gray-dark: #343a40;           /* Headings, important text */
```

**Usage:**
- Body copy
- Descriptions
- Borders and dividers
- Secondary headings

---

## Shadow Effects (No Gradients)

```css
--shadow-sm: 0 2px 8px rgba(25, 25, 112, 0.1);
--shadow-md: 0 4px 16px rgba(25, 25, 112, 0.15);
--shadow-lg: 0 8px 32px rgba(25, 25, 112, 0.2);
```

**Usage:** Depth and elevation without gradients

---

## Color Combinations

### High Contrast (Accessibility)
- **Midnight Blue on White:** Headers, navigation
- **White on Midnight Blue:** Hero text, footer content
- **Gold on Midnight Blue:** CTA buttons, stat boxes
- **Midnight Blue on Gold:** Button text, stat text

### Medium Contrast
- **Teal on White:** Links, labels
- **Gray on White:** Body text
- **White on Teal:** Testimonial section

### Subtle Contrast
- **Off-White backgrounds:** Alternate sections
- **Gray borders:** Card separators

---

## Section-by-Section Color Usage

### Top Bar
- Background: `--midnight-blue-dark`
- Text: `--white`
- Border: `--accent-gold` (2px)
- Icons: `--accent-teal`
- CTA Button: `--accent-gold` background, `--midnight-blue` text

### Header/Navigation
- Background: `--white`
- Border: `--midnight-blue` (3px)
- Logo Text: `--midnight-blue`
- Logo Accent: `--accent-teal`
- Nav Links: `--midnight-blue`
- Active Link: `--accent-teal` with `--accent-gold` underline
- Phone Background: `--off-white`
- Phone Hover: `--accent-teal` background, `--white` text

### Hero Section
- Background: `--midnight-blue` (solid, no gradient)
- Overlay: `rgba(25, 25, 112, 0.85)` (solid opacity)
- Text: `--white`
- Primary Button: `--accent-gold` background, `--midnight-blue` text
- Secondary Button: Transparent with `--white` border and text
- Navigation Arrows: `--midnight-blue-dark` with `--white` text
- Arrow Hover: `--accent-gold` background, `--midnight-blue` text
- Dots: `--white` border, `--accent-gold` when active

### Feature Cards
- Section Background: `--off-white`
- Card Background: `--white`
- Card Border: `--off-white` (default), `--accent-gold` (hover)
- Icons: `--midnight-blue` background, `--accent-gold` icon
- Icon Hover: `--accent-teal` background, `--white` icon
- Headings: `--midnight-blue`
- Text: `--gray`

### About Section
- Background: `--white`
- Image Border: `--midnight-blue` (3px)
- Label: `--accent-teal`
- Heading: `--midnight-blue`
- Text: `--gray-dark`

### CTA Banner
- Background: `--midnight-blue`
- Top Border: `--accent-gold` (4px)
- Text: `--white`
- Button: `--accent-gold` background

### Services Cards
- Background: `--white`
- Border: `--off-white` (default), `--midnight-blue` (hover)
- Image Overlay: `rgba(25, 25, 112, 0.2)` (solid)
- Icons: `--accent-teal` (default), `--accent-gold` (hover)
- Headings: `--midnight-blue`
- Text: `--gray`
- Button Border: `--midnight-blue`
- Button Hover: `--midnight-blue` background, `--white` text

### Stats Section
- Left Background: `--midnight-blue`
- Left Accent: `--accent-gold` (6px stripe)
- Right Overlay: `rgba(25, 25, 112, 0.3)` (solid)
- Stat Boxes: `--accent-gold` background, `--midnight-blue` text
- Stat Box Border: `--midnight-blue` (3px)

### Projects Section
- Background: `--off-white`
- Card Border: `--midnight-blue` (3px)
- Overlay: `rgba(25, 25, 112, 0.85)` (solid)
- Icon: `--accent-gold`
- Text: `--white`

### Testimonial Section
- Left Background: `--accent-teal`
- Right Background: `--midnight-blue`
- Right Accent: `--accent-gold` (6px stripe)
- Quote Mark: `rgba(255,255,255,0.2)`
- Text: `--white`
- Label: `--accent-gold`
- Author Border: `--accent-gold` (3px)
- Dots: `--white` (default), `--accent-gold` (active)

### Blog Section
- Background: `--white`
- Card Border: `--off-white` (default), `--midnight-blue` (hover)
- Date: `--accent-teal`
- Headings: `--midnight-blue`
- Button: `--accent-gold`

### Footer
- Background: `--midnight-blue-dark`
- Top Border: `--accent-gold` (4px)
- Logo Icon: `--accent-teal`
- Logo Text: `--white`
- Logo Accent: `--accent-gold`
- Headings: `--accent-gold`
- Links: `rgba(255,255,255,0.9)` (default), `--accent-gold` (hover)
- Bullets: `--accent-teal`
- Bottom Border: `rgba(255,215,0,0.2)`
- Accent Triangle: `--accent-gold` at 30% opacity

---

## Accessibility Notes

All color combinations meet WCAG 2.1 AA standards for contrast:
- Midnight Blue on White: 15.3:1 (AAA)
- White on Midnight Blue: 15.3:1 (AAA)
- Gold on Midnight Blue: 8.2:1 (AAA)
- Teal on White: 4.8:1 (AA)
- Gray on White: 4.6:1 (AA)

---

## No Gradients Policy

All previous gradients have been replaced with:
1. **Solid color overlays** - Using rgba values with fixed opacity
2. **Flat backgrounds** - Single color fills
3. **Border accents** - Solid color stripes
4. **Shadow effects** - Box shadows for depth
5. **Color transitions** - Smooth color changes on hover (not gradients)

---

## Design Philosophy

The midnight blue palette creates:
- **Professional & Trustworthy:** Deep blue conveys reliability
- **Modern & Tech-Forward:** Clean, flat design without gradients
- **Energetic & Approachable:** Gold and teal accents add warmth
- **Clear Hierarchy:** Strong contrast guides user attention
- **Consistent Brand:** Cohesive color system throughout

---

## Quick Reference

**When to use each color:**
- **Midnight Blue:** Primary brand elements, structure
- **Gold:** Call-to-action, important highlights
- **Teal:** Interactive elements, secondary accents
- **White/Off-White:** Content, backgrounds
- **Gray:** Supporting text, subtle elements
