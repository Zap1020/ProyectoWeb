import { escapeHTML } from "../utils/dom.js";
function resolveAsset(src, base = "") {
  if (!src) return "";
  if (/^(https?:)?\/\//i.test(src) || /^(data:|blob:)/i.test(src)) return src;
  return `${base}${src}`;
}
export function projectCard(project, index = 0, base = "") {
  const cover = resolveAsset(project.cover, base);
  return `<article class="project-card">
    <a href="#project-${escapeHTML(project.id)}" data-project-id="${escapeHTML(project.id)}" aria-label="Ver proyecto ${escapeHTML(project.title)}">
      <div class="project-thumb"><img src="${cover}" alt="${escapeHTML(project.coverAlt || project.title)}" loading="lazy"><span class="project-number">0${index + 1}</span></div>
      <div class="project-meta"><h3>${escapeHTML(project.title)}</h3><span>${escapeHTML(project.category)}</span></div>
      <p class="project-description">${escapeHTML(project.shortDescription || project.description)}</p>
    </a></article>`;
}
