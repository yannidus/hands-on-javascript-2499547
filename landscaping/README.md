# MTLawntransformation website

A static, dependency-free landscaping site (HTML + CSS + vanilla JS).

Open `index.html` in a browser, or serve the folder: `npx serve landscaping`.

## Customize
- **Business name / phone / email / hours:** search `MTLawntransformation`, `(555) 555-0123` and `hello@mtlawntransformation.example` in `index.html`.
- **Photos:** replace files in `images/` (`lawn-stripes.jpg` is the hero and "after" image, `brush-cutter.jpg` is the "before" image; the About section plays `video/mowing-stripes.mp4`). The Projects gallery uses all four photos; add more by copying a `gallery__item` button in `index.html`.
- **Colors:** edit the CSS variables at the top of `styles.css` (`--accent` is the orange).
- **Quote form:** it validates and shows a confirmation, but doesn't send anywhere yet. Hook it up to a form backend at the `TODO` in `script.js`.
