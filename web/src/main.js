// main.js - starts the Svelte app.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { mount } from "svelte";
import "./app.css";
import App from "./App.svelte";

mount(App, { target: document.getElementById("app") });

// Hover glass: tell every glass pill where the pointer is, so its sheen follows it.
if (matchMedia("(hover: hover)").matches) {
  document.addEventListener("pointermove", (e) => {
    const el = e.target.closest?.(".glass-pill, .btn.small, .btn.review-btn");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", e.clientX - r.left + "px");
    el.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });
}
