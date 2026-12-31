/*
 * Formularios de contacto (home y micro formulario de la serie HMS Beagle).
 * Cualquier <form data-contact-form> se valida y se envía por Web3Forms,
 * con mailto como respaldo si no hay clave configurada.
 */
(function () {
	"use strict";

	function dict() {
		return window.INK_CURRENT_DICT || {};
	}

	function isEnglish() {
		return document.documentElement.lang === "en";
	}

	function pickSubject(form, d) {
		var key = form.getAttribute("data-contact-subject-key");
		var en = isEnglish();
		if (key && d[key]) { return d[key]; }
		var attr = en ? "data-contact-subject-en" : "data-contact-subject-es";
		var own = form.getAttribute(attr);
		if (own) { return own; }
		return d.contact_form_subject || (en ? "Message from the site — The Ink Engine" : "Mensaje desde el sitio — The Ink Engine");
	}

	document.querySelectorAll("form[data-contact-form]").forEach(function (form) {
		var statusEl = form.querySelector(".form-status");
		var submitBtn = form.querySelector('button[type="submit"]');
		var eventName = form.getAttribute("data-contact-event") || "contact";
		var fromName = form.getAttribute("data-contact-from") || "The Ink Engine · Contacto";

		form.addEventListener("submit", async function (event) {
			event.preventDefault();
			const d = dict();
			const en = isEnglish();
			const F = window.INK_FORMS || {};
			const cleanText = F.cleanText || ((value, max, newlines) => {
				let text = String(value == null ? "" : value);
				text = newlines ? text.replace(/\r\n?/g, "\n").trim() : text.replace(/\s+/g, " ").trim();
				return max ? text.slice(0, max).trim() : text;
			});
			const cleanEmail = F.cleanEmail || ((value) => cleanText(value, 254).replace(/\s+/g, ""));
			const isEmail = F.isEmail || ((value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value));

			const honeypot = form.querySelector('[name="botcheck"]');
			if (honeypot && honeypot.checked) return;

			const nameField = form.elements["name"];
			const emailField = form.elements["email"];
			const messageField = form.elements["message"];
			const name = cleanText(nameField ? nameField.value : "", 80);
			const email = cleanEmail(emailField ? emailField.value : "");
			const message = cleanText(messageField ? messageField.value : "", 2000, true);

			if (nameField) nameField.value = name;
			if (emailField) emailField.value = email;
			if (messageField) messageField.value = message;

			if (!name || !isEmail(email) || !message) {
				if (statusEl) statusEl.textContent = d.contact_form_invalid || (en ? "Please check the required fields." : "Revisá los campos obligatorios.");
				const invalid = !name ? nameField : (!isEmail(email) ? emailField : messageField);
				if (invalid) invalid.focus();
				return;
			}

			const subject = pickSubject(form, d);
			const key = (window.INK_CONFIG || {}).web3formsKey;

			if (!key) {
				if (statusEl) statusEl.textContent = d.book_mailto || (en ? "Opening your email app…" : "Abriendo tu aplicación de correo…");
				const mailBody = name + " (" + email + ")\n\n" + message;
				if (window.INK_ANALYTICS) { window.INK_ANALYTICS.formMailto(eventName); }
				window.location.href = "mailto:theinkengine@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(mailBody);
				return;
			}

			if (submitBtn) submitBtn.disabled = true;
			if (statusEl) statusEl.textContent = d.contact_form_sending || (en ? "Sending…" : "Enviando…");
			try {
				const response = await fetch("https://api.web3forms.com/submit", {
					method: "POST",
					headers: { "Content-Type": "application/json", Accept: "application/json" },
					body: JSON.stringify({
						access_key: key,
						subject: subject,
						from_name: fromName,
						replyto: email,
						name: name,
						email: email,
						message: message,
						language: en ? "en" : "es",
						page: window.location.href
					})
				});
				const result = await response.json();
				if (!result || !result.success) throw new Error((result && result.message) || "error");
				if (statusEl) statusEl.textContent = d.contact_form_success || (en ? "Done. Your message reached the studio." : "Listo. Tu mensaje llegó al estudio.");
				if (window.INK_ANALYTICS) { window.INK_ANALYTICS.formSuccess(eventName); }
				form.reset();
			} catch (error) {
				if (statusEl) statusEl.textContent = d.contact_form_error || (en ? "Could not send. Please try again or email theinkengine@gmail.com." : "No se pudo enviar. Probá de nuevo o escribime a theinkengine@gmail.com.");
				if (window.INK_ANALYTICS) { window.INK_ANALYTICS.formError(eventName); }
			} finally {
				if (submitBtn) submitBtn.disabled = false;
			}
		});
	});
})();
