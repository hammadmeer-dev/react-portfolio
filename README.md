# Hammad Meer's portfolio

An animated, single-page portfolio built with React, Vite and Tailwind CSS.

**Live site:** https://hammadmeer.netlify.app/

```bash
npm install
npm run dev      # local development
npm run build    # finished site in dist/
npm run lint
```

## Where things are

- `src/content/site.js`: every project, job, tool, link and contact detail. Edit this to update the site.
- `src/App.jsx`: the page, scene by scene.
- `src/director.js`: the only script visitors download. It runs all animation. It moves the diamond between `<Dock />` marks and gives each `data-scene` its scroll progress as `--p` and `--q`, which `src/index.css` turns into motion.
- `public/thumbs/`: project thumbnails. These are placeholder drawings, as WebP files. Replace them with images of the same shape, such as 1440 x 686 pixels.
- `public/archivo-2.woff2`: the font, cut down to English letters, numbers and punctuation. Browsers keep it for a year, so give the file a new name if you change it.
- `index.html`: page title, description and search engine details.
- `vite.config.js`: runs React at build time and puts the finished page, styles and script into one `index.html`, so the first screen loads in one request.

Visitors who ask their device for less motion get the same page without animation.
