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
- `src/components/Director.jsx`: the one script that runs all animation. It moves the diamond between `<Dock />` marks and gives each `data-scene` its scroll progress as `--p` and `--q`, which `src/index.css` turns into motion.
- `public/thumbs/`: project thumbnails. These are placeholder drawings, 1440 x 686 pixels. Replace the files to use your own.
- `index.html`: page title, description and search engine details.
- `vite.config.js`: also writes the finished page into `index.html` at build time, so search engines can read it.

Visitors who ask their device for less motion get the same page without animation.
