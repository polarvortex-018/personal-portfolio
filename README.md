# Sajid Saleem's portfolio

This portfolio uses Vite and vanilla JavaScript. GSAP reveals sections as you scroll, and the site has no backend or browser storage requirements.

## Run locally

1. Install Node.js 22.12 or newer.
2. Open a terminal in this folder and run `npm ci`.
3. Run `npm run dev` and open the local URL printed in the terminal.
4. Run `npm run build` to create `dist/`. Run `npm run preview` to inspect that production build.

## Project structure

```text
index.html                    Page structure, hero, stage and contact
src/main.js                   Project and skill content, hobbies and motion
src/style.css                 Responsive design and reduced-motion styles
public/images/                Optimized WebP photos and social preview
public/favicon.svg            Site icon
vite.config.js                Base paths, sharing metadata and sitemap
.github/workflows/deploy.yml   GitHub Pages deployment
```

## Personalization checklist

- [ ] Project GitHub links currently point to your profile. Change a card's destination in `src/main.js` if you want it to open a specific repository.
- [ ] Replace `[INSTAGRAM_HANDLE]` in both Instagram links in `index.html` with your username, without the @. This enables the DM and highlights links.
- [ ] Add a phone-free PDF at `public/resume-public.pdf`. The download buttons already point there. Check the PDF itself for private contact details before publishing.
- [ ] The reel button opens your Instagram Reel. The site does not load or autoplay it. To show a local video, place it in `public/videos/`, then update the reel card in `index.html`. Use `<video controls muted playsinline preload="none">` and add captions for spoken content.
- [ ] Add or edit event captions in the stage gallery in `index.html`. The supplied stage photos are already included.
- [ ] To change the hero photo, replace `public/images/portrait.webp` with an optimized image and update its alt text and dimensions. `portrait-smile.webp` is another supplied portrait.
- [ ] Fill the seven hobby prompts in `src/main.js` with your own details.
- [ ] Replace `public/images/social-preview.png` if you want a different sharing image. Keep it 1200 × 630 pixels.

## Publish on GitHub Pages

1. Create a GitHub repository. Initialize Git locally if this folder is not already a repository.
2. Commit the files and push to the repository's `main` branch. For a new repository, replace the URL in the commands below.

```sh
git init
git add .
git commit -m "Build portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

3. In the repository, open Settings, then Pages, then Build and deployment. Select GitHub Actions as the source.
4. Open Actions and run the deployment workflow if it has not started. The deployment URL appears in its final step.
5. The build detects whether the repository is a `USERNAME.github.io` site or a project repository. It sets the base path accordingly and generates absolute sharing URLs and `sitemap.xml` for the GitHub Pages address.

For a custom domain, set the `SITE_URL` environment variable in the build step to the public URL. If the site loads at the domain root, set the Vite base to `/` in `vite.config.js`.

## Check on a phone

1. Open the deployed HTTPS URL in Safari on iOS and Chrome on Android.
2. Check the menu, project cards, stage images, email link and resume download.
3. Share the URL to yourself in Instagram and open it inside the app. Check scrolling, tap targets, image loading and the contact links.
4. Enable reduced motion on the device and reload. The role stays still and the content remains visible.
5. Run Lighthouse against the deployed URL for a mobile performance and accessibility audit. Actual scores depend on hosting, device and network.

The desktop hero pins while scrolling through roles. Smaller screens use a gentle timed cycle. Reduced-motion visitors see a static role.
