import React from "react";
import { renderToString } from "react-dom/server";
import App, { extraFor } from "./App.jsx";

export async function render(page) {
  const Extra = await extraFor(page);
  return renderToString(<App page={page} Extra={Extra} />);
}
