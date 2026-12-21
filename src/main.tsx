/**
 * Entry point: mounts the app into `#root` from `index.html`.
 *
 * @packageDocumentation
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/index.css";

/** The mount point declared in `index.html`. */
const root = document.getElementById("root");
if (!root) throw new Error("index.html must contain an element with id 'root'.");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
