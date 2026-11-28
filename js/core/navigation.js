import { $, $$ } from "../utils/dom.js";
export function initNavigation() {
  const current = location.pathname.split("/").pop() || "index.html";
  $$(".main-nav a").forEach(link => {
    const target = link.getAttribute("href").split("/").pop();
    if (target === current) link.setAttribute("aria-current", "page");
  });
  const toggle = $("#nav-toggle");
  const nav = $("#main-nav");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("is-open", open);
  });
}
