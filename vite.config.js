import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer, defineConfig } from "vite";

const esbuild = { jsx: "automatic" };

// React only writes the HTML, here and in development. Visitors never download it.
const prerender = () => ({
  name: "prerender",
  async transformIndexHtml(html, { server }) {
    const vite =
      server ??
      (await createServer({
        configFile: false,
        appType: "custom",
        logLevel: "error",
        esbuild: { ...esbuild, jsxDev: false },
        optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      }));
    try {
      const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
      return html.replace("<!--app-->", () => renderToStaticMarkup(createElement(App)));
    } finally {
      if (!server) await vite.close();
    }
  },
  handleHotUpdate({ file, server }) {
    if (/\/src\/.*\.jsx?$/.test(file)) {
      server.ws.send({ type: "full-reload" });
      return [];
    }
  },
});

// Puts the small stylesheet and script inside index.html, so the first screen
// needs one request instead of three.
const inline = () => ({
  name: "inline",
  apply: "build",
  enforce: "post",
  generateBundle(_, bundle) {
    const page = bundle["index.html"];
    for (const [name, file] of Object.entries(bundle)) {
      if (name.endsWith(".css")) {
        page.source = page.source.replace(
          /<link rel="stylesheet"[^>]*>/,
          () => `<style>${file.source}</style>`,
        );
      } else if (file.type === "chunk") {
        page.source = page.source
          .replace(/<script type="module"[^>]*src=[^>]*><\/script>/, "")
          .replace("</body>", () => `<script type="module">${file.code}</script></body>`);
      } else continue;
      delete bundle[name];
    }
  },
});

export default defineConfig({
  esbuild,
  plugins: [prerender(), inline()],
});
