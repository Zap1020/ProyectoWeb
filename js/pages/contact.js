import { renderHeader } from "../components/header.js";
import { renderFooter } from "../components/footer.js";
import { getProfile } from "../services/profile-service.js";
import { initNavigation } from "../core/navigation.js";
import { $, escapeHTML } from "../utils/dom.js";
renderHeader("../"); renderFooter("../"); initNavigation();
try {
  const p = await getProfile();
  $("#contact-links").innerHTML = p.links.map(link=>`<a href="${escapeHTML(link.url)}" ${link.external?'target="_blank" rel="noreferrer"':''}><strong>${escapeHTML(link.label)}</strong><span>OPEN ↗</span></a>`).join("");
} catch (error) { console.error(error); }
$("#contact-form").addEventListener("submit", e=>{
  e.preventDefault(); const form=e.currentTarget; const feedback=$("#form-feedback");
  if (!form.reportValidity()) { feedback.textContent="Revisa los campos obligatorios."; return; }
  const payload=Object.fromEntries(new FormData(form).entries());
  // TODO: conectar api.post("/contact", payload) cuando exista backend.
  const subject=encodeURIComponent(`Contacto desde portafolio — ${payload.name}`);
  const body=encodeURIComponent(`${payload.message}\n\n${payload.name} · ${payload.email}`);
  feedback.textContent="Se abrirá tu aplicación de correo para completar el envío.";
  window.location.href=`mailto:hola@ejemplo.com?subject=${subject}&body=${body}`;
});
