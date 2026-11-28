import { renderHeader } from "../components/header.js";
import { renderFooter } from "../components/footer.js";
import { getProfile } from "../services/profile-service.js";
import { initNavigation } from "../core/navigation.js";
import { $ , escapeHTML } from "../utils/dom.js";
renderHeader("../"); renderFooter("../"); initNavigation();
try {
  const p = await getProfile();
  $("#profile-content").innerHTML = `
    <div class="profile-art"><img src="../${p.portrait}" alt="${escapeHTML(p.name)} — retrato ilustrado"><div class="profile-caption"><span>${escapeHTML(p.name)}</span><span>${escapeHTML(p.role)}</span></div></div>
    <div class="profile-copy"><p class="eyebrow">THE ARTIST</p><h2>${escapeHTML(p.headline)}</h2><p class="lead">${escapeHTML(p.intro)}</p><p>${escapeHTML(p.bio)}</p>
      <div class="info-block"><h3>Skills & disciplines</h3><div class="skill-list">${p.skills.map(s=>`<span class="skill-chip">${escapeHTML(s)}</span>`).join("")}</div></div>
      <div class="info-block"><h3>Tools of the trade</h3><div class="skill-list">${p.tools.map(s=>`<span class="skill-chip">${escapeHTML(s)}</span>`).join("")}</div></div>
      <div class="profile-facts"><div class="fact"><strong>${escapeHTML(p.location)}</strong><span>BASE</span></div><div class="fact"><strong>${escapeHTML(p.availability)}</strong><span>AVAILABILITY</span></div></div>
    </div>`;
} catch (error) { $("#profile-content").innerHTML = "<p>No fue posible cargar el perfil.</p>"; console.error(error); }
