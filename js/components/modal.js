import { escapeHTML } from "../utils/dom.js";
function resolveAsset(src, base = "") {
  if (!src) return "";
  if (/^(https?:)?\/\//i.test(src) || /^(data:|blob:)/i.test(src)) return src;
  return `${base}${src}`;
}
export function openProjectModal(project, base = "") {
  const root = document.querySelector("#modal-root");
  if (!root) return;
  const gallery = (project.gallery || []).map(src => `<img src="${resolveAsset(src, base)}" alt="${escapeHTML(project.title)} — detalle" loading="lazy">`).join("");
  root.innerHTML = `<div class="modal-backdrop" role="presentation"><section class="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <button class="modal-close" type="button" aria-label="Cerrar">CLOSE ✕</button><p class="eyebrow">${escapeHTML(project.category)} / ${project.year}</p>
    <h2 id="modal-title">${escapeHTML(project.title)}</h2><p>${escapeHTML(project.description)}</p>
    <div class="modal-gallery">${gallery}</div><div class="tag-list">${(project.tools || []).map(t=>`<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
    </section></div>`;
  const close = () => { root.innerHTML = ""; document.removeEventListener("keydown", onKey); };
  const onKey = e => { if (e.key === "Escape") close(); };
  root.querySelector(".modal-close").addEventListener("click", close);
  root.querySelector(".modal-backdrop").addEventListener("click", e => { if (e.target.classList.contains("modal-backdrop")) close(); });
  document.addEventListener("keydown", onKey);
  root.querySelector(".modal-close").focus();
}
