/*
 * Servicio de envío de contacto mediante Web3Forms.
 * Compatible con JavaScript clásico y apertura local del proyecto.
 */
(function (window) {
  "use strict";

  const ENDPOINT = "https://api.web3forms.com/submit";

  function getConfig() {
    return window.WEB3FORMS_CONFIG || {};
  }

  function isConfigured() {
    const key = getConfig().accessKey;
    return Boolean(key && key !== "PEGA_AQUI_TU_WEB3FORMS_ACCESS_KEY");
  }

  function hasCaptchaToken(form) {
    const field = form.querySelector('[name="h-captcha-response"]');
    return Boolean(field && field.value.trim());
  }

  async function send(form) {
    if (!isConfigured()) {
      throw new Error("CONFIG_MISSING");
    }

    if (!hasCaptchaToken(form)) {
      throw new Error("CAPTCHA_REQUIRED");
    }

    const config = getConfig();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    // Campos que Web3Forms espera para identificar el formulario y responder.
    payload.access_key = config.accessKey;
    payload.subject = config.subject || "Nuevo mensaje desde el portafolio";
    payload.from_name = config.fromName || "Portafolio";
    payload.replyto = String(payload.email || "");

    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    let result;
    try {
      result = await response.json();
    } catch (_) {
      throw new Error("INVALID_RESPONSE");
    }

    if (!response.ok || !result.success) {
      const error = new Error(result.message || "SUBMISSION_FAILED");
      error.status = response.status;
      throw error;
    }

    return result;
  }

  window.Web3FormsService = {
    send,
    isConfigured,
    resetCaptcha: function () {
      if (window.hcaptcha && typeof window.hcaptcha.reset === "function") {
        window.hcaptcha.reset();
      }
    }
  };
})(window);
