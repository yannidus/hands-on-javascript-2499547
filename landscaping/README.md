# MTLawntransformation website (French / Montréal)

A static, dependency-free luxury landscaping site (HTML + CSS + vanilla JS): ivory, deep forest green and brass, set in Cormorant Garamond and Jost.

Open `index.html` in a browser, or serve the folder: `npx serve landscaping`.

## Customize
- **Business name / phone / email / hours:** search `MTLawntransformation`, `514 555-0123` and `bonjour@mtlawntransformation.example` in `index.html`.
- **Photos:** replace files in `images/` (`lawn-stripes.jpg` is the hero and "after" image, `brush-cutter.jpg` is the "before" image; the About section plays `video/mowing-stripes.mp4`). The Projects gallery uses all four photos; add more by copying a `gallery__item` button in `index.html`.
- **Colors:** edit the CSS variables at the top of `styles.css` (`--green`, `--ivory`, `--brass`).
- **Consultation form:** it validates input but sends nothing until you set `FORM_ENDPOINT` in `script.js` to a form backend (e.g. Formspree). Until then it asks visitors to call or email.
