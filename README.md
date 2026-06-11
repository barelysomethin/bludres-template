# Luxe Barber Studio – Premium Website Template Documentation

Welcome to the **Luxe Barber Studio** website template! This single-page, responsive frontend template is designed specifically for barbershops, hair salons, and grooming businesses. It is built strictly using **pure HTML, CSS, and Vanilla JavaScript**—ensuring lightning-fast loading speeds, clean structure, accessibility, and modern search engine optimization (SEO).

---

## 📖 Table of Contents
1. [File Directory Structure](#-file-directory-structure)
2. [Compliance Check with Brief](#-compliance-check-with-brief)
3. [The Zero-Code Customization Engine (`config.js`)](#-the-zero-code-customization-engine-configjs)
4. [Color Themes & Design Customization](#-color-themes--design-customization)
5. [Connecting Forms to Email Inbox (Industry Standard)](#-connecting-forms-to-email-inbox-industry-standard)
6. [Managing Sections & Content](#-managing-sections--content)
7. [Developer Guidelines (`style.css` & `script.js`)](#-developer-guidelines-stylecss--scriptjs)
8. [Hosting & Deployment Guide](#-hosting--deployment-guide)

---

## 📂 File Directory Structure

The template codebase is organized cleanly so that both non-technical users and frontend developers can easily find their way around:

```
salon-template/
├── index.html           # Main semantic HTML5 layout structure
├── style.css            # Modular design system, variables, layouts, and animations
├── config.js            # Centralized settings file (modify text, visibility, and colors here)
├── script.js            # Application compiler, navigation highlight, slider, and lightbox
├── assets/              # Vector graphics folder containing offline placeholders
│   ├── hero-placeholder.svg
│   ├── about-placeholder.svg
│   ├── gallery-placeholder.svg
│   └── avatar-placeholder.svg
└── README.md            # Complete user and developer documentation (this file)
```

---

## 📋 Compliance Check with Brief

This template has been meticulously structured to adhere directly to your tech lead's **Trial Brief #1**:

*   **Format:** One-page mobile-first responsive layout (conforms to Section 3 of the brief).
*   **Technologies:** 100% pure HTML, CSS, and Vanilla JS. Zero frameworks, compilation packages, or bulky libraries (conforms to Section 5).
*   **Customization Tokens:** All editable tokens are declared as CSS custom properties in the `:root` pseudo-class at the top of the stylesheet (conforms to Section 5).
*   **Sections Layout Order:** Hero ➔ Services ➔ About ➔ Gallery ➔ Testimonials ➔ Contact / Booking ➔ Footer (conforms to Section 3).
*   **Images:** Packaged with vector SVGs to prevent copyright issues, with standard fallbacks loaded dynamically (conforms to Section 5).

---

## 🛠️ The Zero-Code Customization Engine (`config.js`)

To make the template highly sellable to business owners with **no coding experience**, all layout strings, content fields, section visibilities, and colors are defined inside the `config.js` file.

Open `config.js` in a text editor (Notepad, TextEdit, or VS Code) to manage the entire website from a single configuration object (`salonConfig`).

---

## 🎨 Color Themes & Design Customization

### Selecting a Pre-configured Theme
The template includes three custom themes. Switch the active theme by updating the `activeTheme` key in `config.js` on **Line 14**:

```javascript
activeTheme: 'espresso', // Options: 'espresso' | 'sage' | 'charcoal' | 'custom'
```

1.  **`espresso` (Warm Dark Mode):** Rich chocolate dark backgrounds with soft cream text and warm champagne gold accents. Best for classic, premium boutique grooming shops.
2.  **`sage` (Organic Light Mode):** Clean clay-white backgrounds with forest-green body copy and soft olive buttons. Best for modern hair bars, wellness salons, and spas.
3.  **`charcoal` (Sleek Dark Mode):** High-contrast matte black and carbon charcoal backgrounds with white headings and silver highlights. Best for urban, high-contrast streetwear barbershops.
4.  **`custom` (Custom Mode):** Allows you to specify your own custom hexadecimal colors directly inside the `themes.custom` block of `config.js`.

### Customizing Colors
To define your own custom palette, edit the properties inside the `custom` block of `config.js`:

```javascript
custom: {
  bgPrimary: '#1a1d20',       // Main background color
  bgSecondary: '#212529',     // Card and box backgrounds
  textPrimary: '#f8f9fa',     // Heading text color
  textMuted: '#adb5bd',       // Body text color
  accent: '#e63946',          // Interactive button and hover colors
  accentHover: '#c1121f',     // Button color on hover state
  borderColor: 'rgba(255, 255, 255, 0.1)'
}
```

---

## ✉️ Connecting Forms to Email Inbox (Industry Standard)

Because static templates do not possess databases or email-sending servers, the template incorporates a fetch handler that routes the contact form submissions to any third-party form handler.

### Step-by-Step Setup:
1.  Go to a free static form endpoint provider such as **[Formspree](https://formspree.io/)** or **[Web3Forms](https://web3forms.com/)** and register.
2.  Create a form target for your business email address and copy the endpoint URL (e.g., `https://formspree.io/f/xbjwpore`).
3.  Open `config.js`, find the `contact` block, and paste the URL into `formActionUrl`:

```javascript
contact: {
  ...
  formActionUrl: 'https://formspree.io/f/xbjwpore'
}
```

*   **Offline Mode:** If `formActionUrl` is left empty (`''`), the website runs in **simulation mode** where clicking submit validates input fields and displays a successful booking feedback banner without redirecting or sending actual data.

---

## 🛠️ Managing Sections & Content

### 1. Section Visibility Toggles
Hide sections instantly if a business owner lacks the required content (e.g., no reviews or photos yet). Inside `config.js`, modify these flags:

```javascript
visibility: {
  hero: true,
  services: true,
  about: true,
  gallery: false,       // Hides the portfolio gallery grid and its nav link
  testimonials: true,
  contact: true
}
```

### 2. Services & Pricing Grid
To update treatments, edit the array under `services.items` in `config.js`. You can add new service items or remove existing ones. Ensure each block has the correct parameters:

```javascript
{
  name: 'Signature Hot Towel Shave',
  category: 'Shaves & Beard',
  description: 'Traditional straight razor shave, pre-shave oil, two hot towels, and post-shave balm.',
  price: '$40'
}
```
*   **Booking Interactivity:** The template automatically adds a "Book Service" button to each service card. When clicked, it scrolls down to the booking form, sets the "Desired Treatment" field to the selected service, and auto-focuses the client's name input field.

### 3. Client Testimonials Slider
Reviews are rendered dynamically as a slider. Provide reviews in `testimonials.reviews`:

```javascript
{
  name: 'James Harrington',
  role: 'Loyal Client',
  quote: 'Finding a barber who understands texture is rare. Luxe Barber Studio delivers a flawless haircut every single visit.',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
}
```

---

## 💻 Developer Guidelines (`style.css` & `script.js`)

### 1. Styling Variables
If you want to edit base layout metrics, fonts, or padding, modify the properties at the top of **[style.css](file:///c:/Users/thispc/Desktop/salon-template/style.css)**:

```css
:root {
  /* Fonts */
  --font-heading: 'Cormorant Garamond', serif;
  --font-body: 'Montserrat', sans-serif;

  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 4rem;
  --spacing-xl: 8rem;

  /* Layout Limits */
  --max-width: 1200px;
  --border-radius-md: 8px;
}
```

### 2. Lightbox Modal Integration
We developed a pure Vanilla JS lightbox modal for the portfolio section:
*   Clicking any gallery grid card opens the image in a fixed fullscreen backdrop overlay.
*   The modal closes smoothly by clicking the close cross (`&times;`), clicking the background backdrop, or pressing the `Escape` key.
*   Scrollbars are frozen during open modal states for optimal mobile layout handling.

---

## 🚀 Hosting & Deployment Guide

Static templates are extremely fast and can be hosted for free or low costs:

### 1. Netlify (Drag & Drop)
1.  Zip your project folder (`salon-template/`).
2.  Go to **[app.netlify.com](https://app.netlify.com)** and sign in.
3.  Drag and drop the zip file or folder directly into the deploy upload panel.
4.  Your site will be live instantly with a free SSL certificate.

### 2. GitHub Pages
1.  Create a new repository on your GitHub account (e.g., `luxebarberstudio`).
2.  Commit and push your files to the `main` branch:
    ```bash
    git init
    git add .
    git commit -m "Initial commit Luxe template"
    git remote add origin https://github.com/your-username/luxebarberstudio.git
    git branch -M main
    git push -u origin main
    ```
3.  Go to the repository **Settings** tab ➔ **Pages** tab.
4.  Select `Deploy from a branch` and set the source branch to `main`. Save.

### 3. Vercel
1.  Install the Vercel CLI tool or link your repository directly on **[vercel.com](https://vercel.com/)**.
2.  Run the command from your shell inside your project folder:
    ```bash
    vercel
    ```
3.  Follow the prompts to link the project and deploy it online in seconds.
