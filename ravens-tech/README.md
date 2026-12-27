# Ravens Tech website

Static site for Ravens Tech: plain HTML and CSS, no build step. Upload this folder to any web host.

```bash
npx serve ravens-tech   # preview locally
```

- **Text and links:** `index.html`. The Bean Box links to https://www.thebeanboxcafe.com/ from the menu, the machines list and the footer.
- **Launching Frosti or ZnapCase:** in the "Meet the machines" list, replace "Coming soon" with a link, as The Bean Box row does.
- **Contact email:** `info@ravensnexus.com`, taken from `bean-box/src/config.js`. It appears in the contact section.
- **Before launch:** set `og:image` in `index.html` to its full `https://` address so link previews show the picture.
- **Brand:** the logo, pattern and hero pictures were extracted from the December 2026 brand guide.
- **Glow and gold ring:** `img/glow-*.svg` and `img/ring-*.svg` sit over the hero pictures and line up with them. If you change a hero picture, change or remove both.
