import { renderHeader } from "../components/header.js";
import { renderFooter } from "../components/footer.js";
import { projectCard } from "../components/project-card.js";
import { openProjectModal } from "../components/modal.js";
import { getProjects } from "../services/project-service.js";
import { $, escapeHTML } from "../utils/dom.js";
import { initNavigation } from "../core/navigation.js";
renderHeader("../"); renderFooter("../"); initNavigation();
let allProjects = [];
let activeCategory = "all";
function render() {
  const filtered = activeCategory === "all" ? allProjects : allProjects.filter(p=>p.category === activeCategory);
  $("#project-count").textContent = `${filtered.length} PROJECTS / ${activeCategory === "all" ? "ALL CATEGORIES" : activeCategory.toUpperCase()}`;
  $("#project-grid").innerHTML = filtered.length ? filtered.map((p,i)=>projectCard(p,i,"../")).join("") : `<p class="empty-state">No hay proyectos en esta categoría todavía.</p>`;
}
function renderFilters() {
  const categories = ["all", ...new Set(allProjects.map(p=>p.category))];
  $("#category-filters").innerHTML = categories.map(c=>`<button class="filter-button" type="button" data-category="${escapeHTML(c)}" aria-pressed="${c===activeCategory}">${c==="all"?"All projects":escapeHTML(c)}</button>`).join("");
}
$("#category-filters").addEventListener("click", e=>{
  const button = e.target.closest("[data-category]"); if (!button) return;
  activeCategory = button.dataset.category; renderFilters(); render();
});
$("#project-grid").addEventListener("click", e=>{
  const link = e.target.closest("[data-project-id]"); if (!link) return;
  e.preventDefault(); const project = allProjects.find(p=>String(p.id)===link.dataset.projectId);
  if (project) openProjectModal(project,"../");
});
try { allProjects = await getProjects(); renderFilters(); render(); }
catch (error) { $("#project-grid").innerHTML = `<p class="empty-state">No fue posible cargar los proyectos. Comprueba que el sitio esté ejecutándose desde un servidor local.</p>`; console.error(error); }
