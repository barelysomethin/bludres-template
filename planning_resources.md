# Salon & Barbershop Template Planning Resources

This document compiles the resources, reference analyses, and architectural plan for the **Bludres Studio - Barbershop & Hair Salon** website template. 

---

## 1. Tech Lead's Brief (Highest Authority)
The project must follow these strict requirements:
* **Format**: One-page responsive website.
* **Tech Stack**: Pure HTML, CSS, and Vanilla JavaScript only. **No frameworks, no build tools, no external libraries (like React/Svelte/Tailwind)**.
* **Customization**: All customizable values (colors, fonts, spacing) must be defined as CSS variables at the top of the stylesheet and clearly commented.
* **Layout Order**:
  1. **Hero**: Full-width, headline, short tagline, CTA button ("Book Now").
  2. **Services**: Grid or list, minimum 4 items (name, description, price).
  3. **About**: Photo placeholder + business description paragraph.
  4. **Gallery**: Simple grid with 6 photo placeholders.
  5. **Testimonials**: 3 reviews (name, photo placeholder, quote).
  6. **Contact / Booking**: Address, phone, opening hours, static contact form (name, email, message, submit button).
  7. **Footer**: Business name, navigation links, social media icons.
* **Design**: Premium, modern, mobile-first, fast-loading, clean typography, smooth scrolling.
* **Images**: Placeholder images only (using local asset files or online placeholder services). No copyrighted images.
* **Deliverables**: `index.html`, `style.css`, `script.js`, `assets/` folder, and a `README.md` containing customization instructions.

---

## 2. Reference Site Analysis: Nuage Beauty House
We researched [Nuage Beauty House](https://nuagebeautyhouse.com/) to extract design details that make a beauty site look premium, high-end, and custom (rather than "generic AI"):

* **Color Palette (Warm Earthy Neutrals)**:
  * **Primary Dark Background**: Deep Espresso Brown (`#1E1513` or `#2B201C`) – feels grounded, warm, and sophisticated compared to cold black or gray.
  * **Secondary Neutral Backgrounds**: Soft Taupe (`#625449`) and Warm Sand/Beige (`#BEAA9E` / `#E5DDD5`).
  * **Accents & Textures**: Warm Cream (`#FEFCFA`) for high contrast text or active tabs, and Soft Amber/Champagne Gold (`#C8A27B`) for buttons and active states.
* **Typography**:
  * **Headings**: Editorial, high-contrast serif font (e.g., `Playfair Display` or `Syne`) to give it a boutique look.
  * **Body Text**: Clean, modern, highly readable sans-serif (e.g., `Inter` or `Montserrat`) with letter-spacing for elegance.
* **Layout Styles**:
  * Clean, border-based layouts rather than bulky drop-shadow panels.
  * Aspect ratios of images: Portrait-focused photos (e.g., 4:5 ratios) with subtle rounded corners (`4px` to `8px`) look much more editorial than standard square or landscape images.
* **Micro-interactions**:
  * Soft card hover scaling: `transform: scale(1.02); transition: all 0.4s ease;`.
  * Pill-shaped buttons with filled backgrounds that invert/transition to outlines on hover.
  * Interactive tabs to switch between service categories smoothly.

---

## 3. Core Concept: The `config.js` customizer
To satisfy both the Tech Lead's requirements and make the template highly editable by non-developers, we will build a **dynamic configurations system**:

1. **The `config.js` File**: A single, clean JS file containing all customizable options:
   * **Company Settings**: Name, logo, social links.
   * **Colors & Theme**: HEX values that will automatically override CSS variables on load.
   * **Hero Section**: Titles, subtitle, button text, banner image.
   * **Services list**: List of items that automatically populate the layout.
   * **About / Gallery / Testimonials Content**: All texts, quotes, and image placeholders.
   * **Section Visibility**: Toggle flags to show/hide sections (e.g., `showTestimonials: true/false`).
2. **The Script Parser (`script.js`)**:
   * Reads `config.js` on load.
   * Updates CSS custom properties dynamically (e.g., `document.documentElement.style.setProperty('--color-primary', CONFIG.colors.primary)`).
   * Generates DOM elements dynamically for lists (Services, Gallery, Testimonials).
   * Renders static texts and handles visibility toggles.
   * *Fallback*: If `config.js` is removed or modified incorrectly, the CSS custom properties at the top of `style.css` serve as the absolute fallback.

---

## 4. Development Architecture

```
salon-template/
├── index.html           # Main template markup structure
├── style.css            # Base design system and variables
├── config.js            # User configuration file (no coding required to edit)
├── script.js            # DOM compiler, animations, and interactivity
├── assets/              # Directory for placeholder icons and images
└── README.md            # Detailed documentation for customizers
```

### Font Selection
We will use Google Fonts loaded inside the HTML:
* **Headers**: `Syne` (a modern geometric/editorial display font) and `Cinzel` (serif elegance).
* **Body**: `Inter` (neutral, crisp, highly legible).

### Image Placeholders
We will use professional, copyright-free placeholder images (e.g., from Unsplash Source or local SVG placeholders) matching the dark espresso theme to maintain the premium vibe.
