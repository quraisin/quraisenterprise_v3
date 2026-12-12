# Qurais Enterprise — Personal Profile & Portfolio

A responsive personal profile and portfolio website for Adnan Qurais, branded as Qurais Enterprise. It introduces his full-stack development background, presents his technical skills, and showcases selected mockup and live projects with direct contact links.

## Purpose

- Introduce Adnan Qurais and summarize his professional experience.
- Present his technical skills and technology stack.
- Showcase mockup and live projects with previews, descriptions, and links to the published sites.
- Make it easy to get in touch by phone, email, or WhatsApp.

## Technology stack

- **HTML5** for page content and structure.
- **CSS3** for the custom dark visual theme, responsive layout, and component styling.
- **Bootstrap 5.3.3** for the responsive grid, navigation, offcanvas menu, and modal components, loaded from CDN.
- **JavaScript and jQuery 3.7.1** for smooth scrolling, active navigation, the back-to-top button, and portfolio modal content.
- **Bootstrap Icons 1.11.3** for interface icons, loaded from CDN.
- **Google Fonts:** Space Grotesk, Inter, and IBM Plex Mono.

This is a static website. It has no build step, package manager, or application backend. The contact actions use `tel:`, `mailto:`, and WhatsApp links; the project cards link to external websites.

## Project structure

```text
.
├── index.html          # Main page and portfolio content
├── css/
│   └── style.css       # Custom styles and responsive rules
├── js/
│   └── script.js       # Navigation, scrolling, and portfolio modal behavior
└── img/
    ├── logo-white.png
    └── portfolio/     # Project preview images
```

## Run locally

From the project root, start a simple static server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser. The Bootstrap, Bootstrap Icons, jQuery, and Google Fonts assets are loaded from CDNs, so an internet connection is needed for those resources.
