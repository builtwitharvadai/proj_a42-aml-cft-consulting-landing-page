# AML/CFT Consulting Landing Page

A professional, single-page website for an Anti-Money Laundering (AML) and Counter-Financing of Terrorism (CFT) consulting firm. The landing page establishes credibility, clearly communicates services, and provides a straightforward way for potential clients to initiate contact. This is a static, marketing-focused page designed to convert visitors into leads.

---

## Overview

### Purpose

This website serves as the primary online presence for the consulting firm. Its goals are:

- **Establish credibility** with a clean, professional design and clear positioning.
- **Communicate services** offered around AML/CFT compliance, risk assessment, training, and advisory work.
- **Generate qualified leads** through a simple, low-friction contact form.
- **Educate prospects** about the firm's approach, expertise, and regulatory experience.

### Target Audience

- Compliance officers at banks, fintechs, payment providers, and other regulated entities.
- Executives and legal counsel responsible for regulatory obligations.
- Founders of financial-services startups seeking guidance on AML/CFT program design.
- Regulators, auditors, and partners looking to verify the firm's presence and expertise.

---

## Technology Stack

This is a **pure static site** — no build process, no bundlers, no frameworks.

- **HTML5** — semantic markup for content and structure.
- **CSS3** — hand-written styles, custom properties, responsive layout.
- **Vanilla JavaScript** — small progressive enhancements (menu toggle, form validation, smooth scroll).
- **Formspree** — third-party form handler for the contact form (no backend required).
- **GitHub Pages** — static hosting directly from the `main` branch.

> No `npm install`, no `node_modules`, no compilation step. Open `index.html` in any browser and it runs.

---

## GitHub Pages Deployment

The site is hosted on GitHub Pages. Any push to the `main` branch is automatically published to the live URL within a minute or two.

### First-time setup

1. Go to the repository on GitHub.
2. Click **Settings** → **Pages** (in the left sidebar).
3. Under **Build and deployment**, set:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
4. Click **Save**.
5. Within a few minutes GitHub will show the live URL (e.g. `https://<user>.github.io/<repo>/`).

### Publishing changes

Every commit to `main` triggers a redeploy. To publish an update:

```bash
git add .
git commit -m "Update hero section copy"
git push origin main
```

Wait ~1–2 minutes and refresh the live site. If a change does not appear:

- Hard-refresh the browser (`Cmd/Ctrl + Shift + R`) to bypass the cache.
- Check the **Actions** tab on GitHub for the `pages build and deployment` status.
- Verify the file was actually committed (`git log -1 --stat`).

### Custom domain (optional)

1. Add a `CNAME` file at the repository root containing your domain (e.g. `www.example.com`).
2. In your DNS provider, add a `CNAME` record pointing your domain to `<user>.github.io`.
3. In **Settings → Pages**, enter the custom domain and enable **Enforce HTTPS**.

---

## Contact Form Configuration (Formspree)

The contact form is powered by [Formspree](https://formspree.io), which handles submissions and forwards them to a chosen email address. **No server-side code is required.**

### Step-by-step setup

1. **Create a Formspree account** at [https://formspree.io](https://formspree.io) (free tier allows a limited number of submissions per month).
2. **Create a new form** from the Formspree dashboard:
   - Click **New Form**.
   - Give it a name (e.g. `AML/CFT Landing Page Contact`).
   - Set the destination email — this is where enquiries will be delivered.
3. **Copy the form endpoint.** It looks like `https://formspree.io/f/xxxxxxxx`.
4. **Update `index.html`** — find the `<form>` element and set its `action` attribute:

   ```html
   <form action="https://formspree.io/f/xxxxxxxx" method="POST">
     <input type="text"  name="name"    required>
     <input type="email" name="email"   required>
     <textarea           name="message" required></textarea>
     <button type="submit">Send</button>
   </form>
   ```
5. **Commit and push** the change to `main` — it will be live within a minute.
6. **Send a test submission** from the live site and confirm the email arrives (check spam on the first try).

### Formspree tips

- **Custom thank-you page:** add `<input type="hidden" name="_next" value="https://your-domain.com/thanks.html">` to redirect after submission.
- **Spam protection:** add `<input type="text" name="_gotcha" style="display:none">` as a honeypot field.
- **Reply-to header:** add `<input type="hidden" name="_replyto" value="user@example.com">` if you want replies to go directly to the sender.
- **Upgrading plans:** the free tier is capped at ~50 submissions/month. Upgrade in the Formspree dashboard if volume grows.

---

## Updating Content (No Developer Required)

Most content changes can be made by editing the source files directly on GitHub — click any file in the repo, then click the pencil icon, edit, and commit.

### Editing text

- Open **`index.html`** on GitHub.
- Find the text you want to change (use `Ctrl/Cmd + F` to search).
- Edit the text between the HTML tags — e.g. change `<h1>Welcome</h1>` to `<h1>Hello</h1>`.
- Do **not** change the tags themselves (`<h1>`, `<p>`, `<a>` etc.) — only the text between them.
- Scroll down, add a short commit message ("Update hero heading"), click **Commit changes**.

### Replacing images

- Upload the new image to the `assets/` folder (drag-and-drop on GitHub works).
- Keep the filename simple and use the same extension where possible (`.jpg`, `.png`, `.svg`, `.webp`).
- In `index.html`, update the `src="assets/old-name.jpg"` reference to point at the new file.
- Recommended sizes:
  - Hero image: ~1920×1080, under 300 KB.
  - Team photos: ~800×800, under 150 KB.
  - Logos: SVG preferred, otherwise PNG with a transparent background.

### Changing colours

- Open **`styles.css`**.
- Near the top you will find a `:root { … }` block with named colour variables:

  ```css
  :root {
    --color-primary:   #0f3d5c;
    --color-accent:    #c9a24b;
    --color-text:      #1a1a1a;
    --color-bg:        #ffffff;
    --color-muted:     #6b7280;
  }
  ```
- Change the hex values to your new colours. The change applies everywhere the variable is used — no need to hunt through the file.

### Updating contact details

- Email, phone number, and address appear in **`index.html`** in the footer and contact section.
- Search for the existing value (e.g. `contact@example.com`) and replace it wherever it appears.

### Adding or editing a service

- Locate the services section in `index.html` (search for `<!-- services -->` or the heading text).
- Copy an existing service block (a `<div>` or `<article>` element) and paste it below.
- Edit the heading, description, and icon reference in the copy.

---

## File Structure

```
.
├── index.html      # Page markup and content — all text, sections, and links live here
├── styles.css      # All visual styling: colours, layout, typography, responsive rules
├── script.js       # Small progressive enhancements (menu toggle, form UX, smooth scroll)
├── assets/         # Images, logos, icons, and any other static media
└── README.md       # This file
```

### What each file does

- **`index.html`** — the single page delivered to visitors. All copy, section structure, and links are here.
- **`styles.css`** — controls the look and feel: colours, fonts, spacing, breakpoints. Edit here for visual tweaks.
- **`script.js`** — small interactive touches. The page still works with JavaScript disabled; JS only enhances.
- **`assets/`** — put all images, favicons, and downloadable PDFs here. Reference them from HTML with `assets/filename.ext`.

---

## Browser Compatibility

Tested and supported on the latest two major versions of:

- **Google Chrome** (desktop and Android)
- **Safari** (macOS and iOS)
- **Mozilla Firefox** (desktop and Android)
- **Microsoft Edge** (desktop)

Notes:

- The site is fully responsive: layouts adapt for mobile (≤ 640 px), tablet (641–1024 px), and desktop (≥ 1025 px).
- CSS custom properties and modern flex/grid layout are used, so **Internet Explorer 11 is not supported**.
- No JavaScript is required to view content — every section, including the contact form, degrades gracefully.

---

## Accessibility

- Semantic HTML landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`) are used for screen-reader navigation.
- All images include descriptive `alt` text.
- Colour contrast meets WCAG AA against the light background.
- Interactive elements are keyboard-navigable and show a visible focus outline.
- Please preserve these patterns when editing.

---

## Local Preview

You don't need any tools to preview changes locally — just open `index.html` in a browser.

If you'd prefer a local web server (recommended for testing the contact form and relative paths):

```bash
# Python 3
python3 -m http.server 8000

# or with Node.js
npx serve .
```

Then visit [http://localhost:8000](http://localhost:8000).

---

## Performance & Optimization

### Performance Targets

Target Lighthouse scores: **Performance 90+, Accessibility 90+, Best Practices 90+, SEO 90+**.

### Optimizations Applied

- Image optimization via Unsplash URL parameters
- Lazy loading for below-fold images
- Efficient CSS with custom properties
- Vanilla JavaScript for minimal overhead
- Font Awesome and Google Fonts loaded from CDN

### SEO

- Comprehensive meta tags for search engines and social sharing
- Semantic HTML5 structure
- Descriptive alt text for images

### Cross-Browser Compatibility

- Tested on Chrome, Firefox, Safari, Edge
- Uses modern CSS features with fallbacks
- JavaScript uses widely-supported APIs

### Future Enhancements (Optional)

- Consider CSS/JS minification for production
- Implement Content Security Policy headers
- Add structured data (JSON-LD) for rich search results
- Set up web analytics (Google Analytics, Plausible)

### Testing Instructions

- Run Lighthouse audit: Open Chrome DevTools > Lighthouse tab > Generate report
- Test across devices using browser dev tools responsive mode
- Verify form submission with Formspree

---

## Technical Support

For issues that cannot be resolved by editing content:

- **GitHub Issues** — open an issue on this repository describing the problem, the browser used, and a screenshot if possible.
- **Formspree support** — for anything related to form submissions or delivery: [https://help.formspree.io](https://help.formspree.io).
- **GitHub Pages status** — if the site is unreachable, check [https://www.githubstatus.com](https://www.githubstatus.com).

For urgent updates (e.g. contact details are wrong on the live site), the fastest path is:

1. Edit the file directly on GitHub.
2. Commit to `main`.
3. Wait 1–2 minutes for GitHub Pages to redeploy.

---

## License

Content and code © the consulting firm. All rights reserved unless stated otherwise.
