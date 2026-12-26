# TestTechnique

## urho. Creative Studio

Open `index.html` directly or run `npx --yes serve .` from the repository root and open the local URL it prints. The static site needs no build step.

## Structure

- `index.html` contains all 11 sections and the contact links.
- `css/styles.css` uses a fluid desktop scale, Grid, Flexbox and smaller layouts for tablets and phones.
- `src/main.js` controls the fixed header, mobile menu, slides, portfolio and motion preferences. Local GSAP and ScrollTrigger files live in `src/vendor/`.
- `fonts/` contains Latin WOFF2 subsets and licenses. `images/` contains WebP copies, the developer’s PNG and SVGs extracted from Figma.

## Design and testing

At 1920 px the page is 11273 px tall. Chrome checks covered 1920, 1440, 1024, 768, 390 and 360 px. Check the anchors, keyboard focus, Escape, both sliders, portfolio captions and reduced motion when editing.

The hero and Features use gray silhouettes. Both About images, the bag project, agency interior and technology panel retain gray placeholders. Replace these seven visuals when artwork is available. Extra hero slides reuse About and Portfolio. Project labels use the supplied mockup names where copy was missing. Social profiles, useful links, full articles and case studies have no supplied URLs. Calls to action use in-page destinations.

## GitHub and Netlify

1. Review `git status`, `git log --oneline` and `git remote -v`. Confirm that origin points to the intended GitHub repository.
2. Once publishing is approved, run `git push -u origin main`.
3. Import that repository in Netlify. Select main, leave the build command empty and publish the repository root (`.`). Use the Git checkout to exclude local references and temporary test files. Review the preview before going live.

## 90-second demo

- 0–20 seconds — Show the file structure and how the 1920 px reference maps to the page.
- 20–45 seconds — Scroll through the sections, highlighting original artwork, typography and WebP crops.
- 45–70 seconds — Use the sliders, keyboard portfolio controls, mobile menu and Escape.
- 70–90 seconds — Show reduced motion, the responsive checks and the outstanding artwork and destinations.
