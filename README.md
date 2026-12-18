# Almeen Collective — Ideas in Orbit

A responsive, standalone website for Almeen Collective & Consult Ltd. It uses the supplied golden identity artwork and clean logo, plus a high-resolution custom image atlas for the service cards.

## Preview

Open `index.html` in a browser. Keep the `assets` directory beside it so the logo and service imagery load. The Google Fonts connection improves the display typography; system fallbacks are included for offline viewing.

## Edit

- `index.html` — page copy, service details, navigation and project request form
- `styles.css` — midnight / silver / cyan / gold visual design, responsive layouts and animation
- `script.js` — navigation, service details, project filtering, motion, and local project-brief actions
- `assets/` — supplied brand images and generated service-image atlas

## Publish without Netlify

This is a static site and can be published on GitHub Pages or another static host. For GitHub Pages, upload the contents of this folder to the repository root, then choose **Settings → Pages → Deploy from a branch → `main` → `/ (root)**.

The project-request form currently creates a brief on the visitor’s device that can be copied or downloaded. To receive requests online, connect the form to an inbox endpoint or backend after choosing where requests should go.

## Image asset note

`assets/service-image-atlas.jpg` is one generated six-panel, 3-column by 2-row image atlas. The site crops each panel to illustrate the corresponding service card and feature section.

