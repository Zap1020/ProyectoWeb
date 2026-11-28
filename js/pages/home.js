import { renderHeader } from "../components/header.js";
import { renderFooter } from "../components/footer.js";
import { projectCard } from "../components/project-card.js";
import { getProjects } from "../services/project-service.js";
import { initPixelScene } from "../components/pixel-scene.js";
import { initNavigation } from "../core/navigation.js";
renderHeader(""); renderFooter(""); initNavigation(); initPixelScene();
try {
  const projects = (await getProjects()).filter(p => p.featured).slice(0, 3);
  document.querySelector("#featured-projects").innerHTML = projects.map((p,i)=>projectCard(p,i,"")).join("");
} catch (error) {
  document.querySelector("#featured-projects").innerHTML = `<p class="empty-state">No fue posible cargar los proyectos destacados.</p>`;
  console.error(error);
}
