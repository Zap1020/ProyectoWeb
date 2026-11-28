// Punto de extensión para interacciones adicionales del escenario pixel art.
export function initPixelScene() {
  document.querySelectorAll(".hotspot").forEach((hotspot, index) => {
    hotspot.addEventListener("pointerenter", () => hotspot.dataset.active = "true");
    hotspot.addEventListener("pointerleave", () => delete hotspot.dataset.active);
    hotspot.addEventListener("focus", () => hotspot.dataset.active = "true");
    hotspot.addEventListener("blur", () => delete hotspot.dataset.active);
  });
}
