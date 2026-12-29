import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/global.css";
import App, { extraFor } from "./App.jsx";
import { pageFor } from "./content.mjs";

const root = document.getElementById("root");
const page = pageFor(location.pathname);
extraFor(page).then(Extra => {
  const app = <React.StrictMode><App page={page} Extra={Extra} /></React.StrictMode>;
  if (root.hasChildNodes()) {
    hydrateRoot(root, app);
  } else {
    document.title = page.title;
    createRoot(root).render(app);
  }
});
