export function renderFooter(base = "") {
  const host = document.querySelector("#site-footer");
  if (!host) return;
  host.className = "site-footer";
  host.innerHTML = `<span>© ${new Date().getFullYear()} Omar Josué Tovar</span><span>Designed with pixels & imagination</span><a href="#main" aria-label="Volver al principio de esta página">Back to top ↑</a>`;
}
