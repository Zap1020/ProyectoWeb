export function renderHeader(base = "") {
  const host = document.querySelector("#site-header");
  if (!host) return;
  host.className = "site-header";
  host.innerHTML = `
    <a class="brand" href="${base}index.html" aria-label="Omar Tovar, inicio">
      <span class="brand-mark" aria-hidden="true">OT</span>
      <span class="brand-copy"><strong>OMAR TOVAR</strong><small>CONCEPT ARTIST</small></span>
    </a>
    <button class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Abrir navegación">☰</button>
    <nav class="main-nav" id="main-nav" aria-label="Navegación principal">
      <a href="${base}pages/work.html">Work</a><a href="${base}pages/about.html">About</a><a href="${base}pages/contact.html">Contact</a>
    </nav>
    <div class="header-social"><a href="https://www.artstation.com/" target="_blank" rel="noreferrer">ArtStation ↗</a><a href="mailto:hola@ejemplo.com">Email ↗</a></div>`;
}
