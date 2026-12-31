/*
 * Compra de obra — diálogo de adquisición de las subpáginas de colección.
 * Escucha el evento "ink:acquire" que dispara works.js y arma el mensaje
 * (Web3Forms o mailto) con la obra, el precio y el código de descuento.
 */
(function () {
	var dialog = document.getElementById("acquisition-dialog");
	var form = document.getElementById("acquisition-form");
	var closeBtn = document.getElementById("acquisition-close");
	var cancelBtn = document.getElementById("acquisition-cancel");
	var statusEl = document.getElementById("acquisition-status");
	var workLabelEl = document.getElementById("acquisition-work-label");
	var priceEl = document.getElementById("acquisition-price-value");
	var selectedWork = null;
	var lastOpener = null;
	if (!dialog || !form) return;

	function currentLang() {
		return document.documentElement.lang === "en" ? "en" : "es";
	}

	function dict() {
		return window.INK_CURRENT_DICT || {};
	}

	function text(key, fallback) {
		var value = dict()[key];
		return value || fallback;
	}

	function pick(value, lang) {
		if (value && typeof value === "object") {
			return value[lang] || value.es || value.en || "";
		}
		return value || "";
	}

	function workLabel(work, lang) {
		if (!work) return "";
		var parts = [pick(work.title, lang)];
		var medium = pick(work.medium, lang);
		var dimensions = pick(work.dimensions, lang);
		if (medium) parts.push(medium);
		if (dimensions) parts.push(dimensions);
		return parts.filter(Boolean).join(" · ");
	}

	function priceLabel(work, lang) {
		var price = work && pick(work.price, lang);
		if (!price) return text("acquisition_price_value", "—");
		if (window.INK_COUPON && window.INK_COUPON.pct() && work.priceValue) {
			return price + " → " + window.INK_COUPON.formatUsd(work.priceValue) +
				" (−" + window.INK_COUPON.pct() + "%)";
		}
		return price;
	}

	function refreshSummary() {
		if (!selectedWork) return;
		var lang = currentLang();
		if (workLabelEl) workLabelEl.textContent = workLabel(selectedWork, lang);
		if (priceEl) priceEl.textContent = priceLabel(selectedWork, lang);
	}

	function focusOpener() {
		if (lastOpener && typeof lastOpener.focus === "function") lastOpener.focus();
	}

	function openDialog(index, opener) {
		var works = window.WORKS || [];
		selectedWork = works[index] || null;
		if (!selectedWork) return;
		lastOpener = opener || null;
		form.reset();
		if (statusEl) statusEl.textContent = "";
		if (codeInput) {
			codeInput.value = window.INK_COUPON ? window.INK_COUPON.code() : "";
		}
		if (codeStatus) {
			codeStatus.textContent = (window.INK_COUPON && window.INK_COUPON.pct())
				? "−" + window.INK_COUPON.pct() + "%"
				: "";
		}
		refreshSummary();
		if (typeof dialog.showModal === "function") {
			dialog.showModal();
		} else {
			dialog.setAttribute("open", "");
		}
		var first = form.querySelector('input[name="name"]');
		if (first) first.focus();
	}

	function closeDialog() {
		if (typeof dialog.close === "function") {
			dialog.close();
		} else {
			dialog.removeAttribute("open");
		}
		focusOpener();
	}

	document.addEventListener("ink:acquire", function (event) {
		var detail = event.detail || {};
		openDialog(detail.index, detail.opener);
	});
	var codeInput = document.getElementById("acquisition-code");
	var codeStatus = document.getElementById("acquisition-code-status");

	function codePreview(record) {
		if (!codeStatus) return;
		if (record && selectedWork && selectedWork.priceValue && window.INK_COUPON) {
			codeStatus.textContent = (currentLang() === "en" ? "Price with code: " : "Precio con código: ") +
				window.INK_COUPON.formatUsd(selectedWork.priceValue) + " (−" + record.pct + "%)";
		} else {
			codeStatus.textContent = currentLang() === "en" ? "Invalid or expired code." : "Código inválido o vencido.";
		}
	}

	function applyCode() {
		if (!codeInput || !window.INK_COUPON) return;
		var typed = codeInput.value.trim();
		if (!typed) {
			window.INK_COUPON.clear();
			if (codeStatus) codeStatus.textContent = "";
			refreshSummary();
			return;
		}
		window.INK_COUPON.validate(typed).then(function (record) {
			if (record) {
				window.INK_COUPON.apply(record);
				codeInput.value = record.code;
				codePreview(record);
			} else {
				window.INK_COUPON.clear();
				codePreview(null);
			}
			refreshSummary();
		});
	}

	var codeTimer = null;
	function applyCodeSoon() {
		if (!codeInput) return;
		var canonical = codeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
		clearTimeout(codeTimer);
		if (canonical.length < 13) return;
		codeTimer = setTimeout(applyCode, 400);
	}

	if (codeInput) {
		codeInput.addEventListener("blur", applyCode);
		codeInput.addEventListener("input", applyCodeSoon);
	}
	document.addEventListener("inkcoupon:change", refreshSummary);
	if (closeBtn) closeBtn.addEventListener("click", closeDialog);
	if (cancelBtn) cancelBtn.addEventListener("click", closeDialog);
	dialog.addEventListener("click", function (event) {
		if (event.target === dialog) closeDialog();
	});
	dialog.addEventListener("close", function () {
		if (window.INK_COUPON) window.INK_COUPON.clear();
		if (codeInput) codeInput.value = "";
		if (codeStatus) codeStatus.textContent = "";
		focusOpener();
	});
	new MutationObserver(refreshSummary).observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["lang"]
	});

	form.addEventListener("submit", function (event) {
		event.preventDefault();
		var honeypot = form.querySelector('[name="botcheck"]');
		if (honeypot && honeypot.checked) return;
		var lang = currentLang();
		if (!selectedWork) {
			if (statusEl) {
				statusEl.textContent = text("acquisition_invalid", lang === "en" ? "Please choose a work first." : "Elegí una obra primero.");
			}
			return;
		}
		if (!form.checkValidity()) {
			if (statusEl) {
				statusEl.textContent = text("acquisition_invalid", lang === "en" ? "Please check the required fields." : "Revisá los campos obligatorios.");
			}
			var invalid = form.querySelector(":invalid");
			if (invalid) invalid.focus();
			return;
		}

		var F = window.INK_FORMS || {};
		var clean = F.cleanText || function (value, maxLength) { return String(value == null ? "" : value).trim().slice(0, maxLength || 0); };
		var cleanEmail = F.cleanEmail || function (value) { return clean(value, 254).replace(/\s+/g, ""); };
		var isEmail = F.isEmail || function (value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value); };

		var emailInput = form.elements["email"];
		var emailValue = cleanEmail(emailInput ? emailInput.value : "");
		if (!isEmail(emailValue)) {
			if (statusEl) {
				statusEl.textContent = text("acquisition_invalid", lang === "en" ? "Please check the required fields." : "Revisá los campos obligatorios.");
			}
			if (emailInput) emailInput.focus();
			return;
		}
		if (emailInput) emailInput.value = emailValue;

		var work = selectedWork;
		var workTitle = pick(work.title, lang) || (lang === "en" ? "Work" : "Obra");
		var workValue = clean(workLabel(work, lang), 300, false);
		var workPrice = priceLabel(work, lang);
		var workInput = form.elements["work"];
		if (workInput) workInput.value = workValue;

		var delivery = form.elements["delivery"];
		var deliveryValue = "";
		if (delivery && delivery.value && delivery.selectedOptions && delivery.selectedOptions[0]) {
			deliveryValue = clean(delivery.selectedOptions[0].textContent, 80, false);
		}

		var lines = [
			lang === "en" ? "Hello," : "Hola,",
			"",
			lang === "en" ? "I would like to buy this work:" : "Quiero comprar esta obra:",
			"",
			lang === "en" ? "Purchase details:" : "Datos de la compra:",
			"· " + text("acquisition_work_label", lang === "en" ? "Work" : "Obra") + ": " + workValue,
			"· " + text("acquisition_price_label", lang === "en" ? "Price" : "Precio") + ": " + workPrice
		];
		[
			["name", "book_name", lang === "en" ? "Name" : "Nombre", 80],
			["email", "book_email", "Email", 254],
			["country", "acquisition_country", lang === "en" ? "Country and city" : "País y ciudad", 100]
		].forEach(function (field) {
			var input = form.elements[field[0]];
			var value = input ? clean(input.value, field[3], false) : "";
			if (input) input.value = value;
			if (value) {
				lines.push("· " + text(field[1], field[2]) + ": " + value);
			}
		});
		var nameValue = form.elements["name"] ? form.elements["name"].value : "";
		var countryValue = form.elements["country"] ? form.elements["country"].value : "";
		var missingField = !nameValue ? form.elements["name"] : (!countryValue ? form.elements["country"] : (!deliveryValue ? delivery : null));
		if (missingField) {
			if (statusEl) {
				statusEl.textContent = text("acquisition_invalid", lang === "en" ? "Please check the required fields." : "Revisá los campos obligatorios.");
			}
			missingField.focus();
			return;
		}
		if (deliveryValue) {
			lines.push("· " + text("acquisition_delivery", lang === "en" ? "Delivery" : "Entrega") + ": " + deliveryValue);
		}
		var couponCode = window.INK_COUPON ? window.INK_COUPON.code() : "";
		var couponPct = window.INK_COUPON ? window.INK_COUPON.pct() : 0;
		if (couponCode && couponPct) {
			lines.push("· " + (lang === "en" ? "Discount code" : "Código de descuento") + ": " + couponCode + " (−" + couponPct + "%)");
		}
		var message = form.elements["message"];
		var messageValue = message ? clean(message.value, 1500, true) : "";
		if (message) message.value = messageValue;
		if (messageValue) {
			lines.push("· " + text("acquisition_message", lang === "en" ? "Purchase or delivery instructions" : "Compra o instrucciones de entrega") + ": " + messageValue);
		}
		lines.push("", lang === "en" ? "Thank you." : "Gracias.");

		var subject = (lang === "en" ? "Purchase" : "Compra") + " — " + workTitle + " — The Ink Engine";
		var submitBtn = form.querySelector('button[type="submit"]');
		var originalLabel = submitBtn ? submitBtn.textContent : "";
		var accessKey = (window.INK_CONFIG || {}).web3formsKey;

		function setBusy(busy) {
			if (!submitBtn) return;
			submitBtn.disabled = busy;
			submitBtn.textContent = busy ? text("book_sending", lang === "en" ? "Sending…" : "Enviando…") : originalLabel;
		}

		if (!accessKey) {
			if (statusEl) {
				statusEl.textContent = text("book_mailto", lang === "en" ? "Opening your email app…" : "Abriendo tu aplicación de correo…");
			}
			if (window.INK_ANALYTICS) {
				window.INK_ANALYTICS.formMailto("gallery_inquiry", { work: workTitle });
			}
			window.location.href = "mailto:theinkengine@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\r\n"));
			return;
		}

		if (statusEl) statusEl.textContent = text("book_sending", lang === "en" ? "Sending…" : "Enviando…");
		setBusy(true);

		fetch("https://api.web3forms.com/submit", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				"Accept": "application/json"
			},
			body: JSON.stringify({
				access_key: accessKey,
				subject: subject,
				from_name: "The Ink Engine",
				replyto: emailValue,
				name: (form.elements["name"] || {}).value || "",
				email: emailValue,
				country: (form.elements["country"] || {}).value || "",
				delivery: deliveryValue,
				work: workValue,
				price: workPrice,
				discount_code: couponCode,
				discount_pct: couponPct,
				message: lines.join("\n")
			})
		}).then(function (response) {
			return response.json();
		}).then(function (data) {
			if (!data || !data.success) {
				throw new Error((data && data.message) || "send failed");
			}
			form.reset();
			if (window.INK_COUPON) window.INK_COUPON.clear();
			if (codeStatus) codeStatus.textContent = "";
			if (statusEl) {
				statusEl.textContent = text("book_success", lang === "en" ? "Done. Your purchase request arrived; I'll reply to your email." : "Listo. Tu solicitud de compra llegó; te respondo a tu correo.");
			}
			if (window.INK_ANALYTICS) {
				window.INK_ANALYTICS.formSuccess("gallery_inquiry", { work: workTitle, price: workPrice });
			}
		}).catch(function () {
			if (statusEl) {
				statusEl.textContent = text("book_error", lang === "en" ? "Could not send. Please try again or email theinkengine@gmail.com." : "No se pudo enviar. Probá de nuevo o escribime a theinkengine@gmail.com.");
			}
			if (window.INK_ANALYTICS) {
				window.INK_ANALYTICS.formError("gallery_inquiry", { work: workTitle });
			}
		}).then(function () {
			setBusy(false);
		});
	});
})();
