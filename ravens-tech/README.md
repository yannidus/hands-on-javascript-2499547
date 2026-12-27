# Ravens Tech website

Static site for Ravens Tech: plain HTML and CSS, no build step. Upload this folder to any web host.

```bash
npx serve ravens-tech   # preview locally
```

- **Text and links:** `index.html`. The Bean Box links to https://www.thebeanboxcafe.com/.
- **Launching Frosti or ZnapCase:** replace "Coming soon" in both the "Meet the machines" list and the machine's own section.
- **Contact email:** `info@ravensnexus.com`, taken from `bean-box/src/config.js`. It appears in the Frosti, ZnapCase and contact links.
- **Before launch:** set `og:image` in `index.html` to its full `https://` address so link previews show the picture.
- **Brand:** the logo, pattern and hero pictures were extracted from the December 2026 brand guide. The kiosk picture and Bean Box logo come from `bean-box/`.
