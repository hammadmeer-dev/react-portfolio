import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Writes the finished page into index.html at build time, so search engines
// and visitors without JavaScript get all of the content.
const prerender = () => ({
  name: "prerender",
  apply: "build",
  async transformIndexHtml(html) {
    const server = await createServer({
      configFile: false,
      appType: "custom",
      logLevel: "error",
      esbuild: { jsx: "automatic", jsxDev: false },
      optimizeDeps: { noDiscovery: true },
      server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    });
    try {
      const { default: App } = await server.ssrLoadModule("/src/App.jsx");
      return html.replace("<!--app-->", () => renderToString(createElement(App)));
    } finally {
      await server.close();
    }
  },
});

export default defineConfig({
  plugins: [react(), prerender()],
  base: "./", // Ensure relative paths for assets
});
