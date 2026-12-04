// Controlador de contacto: JavaScript clásico, compatible con file://.
(function () {
  "use strict";

  const P = window.Portfolio;
  if (!P) return;
  window.PORTFOLIO_READY.then(() => {
  P.renderHeader("../");
  P.renderFooter("../");

  const profile = P.getProfile();
  const linksHost = P.$("#contact-links");

  if (linksHost) {
    linksHost.innerHTML = (profile.links || []).map(link =>
      `<a href="${P.escapeHTML(link.url)}" ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <strong>${P.escapeHTML(link.label)}</strong><span>OPEN ↗</span>
      </a>`
    ).join("");
  }

  const form = P.$("#contact-form");
  const feedback = P.$("#form-feedback");
  const submitButton = P.$("#contact-submit");

  if (!form || !feedback || !submitButton) return;

  function showFeedback(message, state) {
    feedback.textContent = message;
    feedback.className = `form-feedback is-${state}`;
  }

  function setSending(isSending) {
    submitButton.disabled = isSending;
    submitButton.setAttribute("aria-busy", String(isSending));
    submitButton.innerHTML = isSending
      ? 'Enviando… <span aria-hidden="true">…</span>'
      : 'Enviar mensaje <span aria-hidden="true">↗</span>';
  }

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!form.reportValidity()) {
      showFeedback("Revisa los campos obligatorios antes de enviar.", "error");
      return;
    }

    if (!window.Web3FormsService || !window.Web3FormsService.isConfigured()) {
      showFeedback("Falta configurar el Access Key en js/config/web3forms-config.js.", "error");
      return;
    }

    const captchaResponse = form.querySelector('[name="h-captcha-response"]');
    if (!captchaResponse || !captchaResponse.value.trim()) {
      showFeedback("Completa la verificación hCaptcha antes de enviar.", "error");
      return;
    }

    setSending(true);
    showFeedback("Enviando tu mensaje…", "info");

    try {
      await window.Web3FormsService.send(form);
      form.reset();
      window.Web3FormsService.resetCaptcha();
      showFeedback("¡Mensaje enviado! Gracias por contactarme. Te responderé pronto.", "success");
    } catch (error) {
      window.Web3FormsService.resetCaptcha();

      if (error.message === "CONFIG_MISSING") {
        showFeedback("Configura primero tu Access Key de Web3Forms.", "error");
      } else if (error.message === "CAPTCHA_REQUIRED") {
        showFeedback("Completa la verificación hCaptcha antes de enviar.", "error");
      } else if (error.message === "Failed to fetch" || error instanceof TypeError) {
        showFeedback("No se pudo conectar con Web3Forms. Comprueba tu conexión e inténtalo de nuevo.", "error");
      } else {
        showFeedback(error.message && error.message !== "SUBMISSION_FAILED"
          ? `No se pudo enviar el mensaje: ${error.message}`
          : "No se pudo enviar el mensaje. Inténtalo de nuevo en unos momentos.", "error");
      }
    } finally {
      setSending(false);
    }
  });
  }).catch(() => { const host=document.querySelector("#contact-links"); if(host)host.textContent="No se pudieron cargar los datos. Inicia el proyecto con Live Server."; });
})();
