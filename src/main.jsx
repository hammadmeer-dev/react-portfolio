import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The build writes the page into index.html, so there it only needs waking up.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
