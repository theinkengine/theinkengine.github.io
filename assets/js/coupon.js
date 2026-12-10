(function () {
	"use strict";

	var KEY = "ink_coupon_v1";
	var FILE = "assets/data/coupons.json";
	var state = { code: "", pct: 0, exp: "" };
	var dataPromise = null;
	var banner = null;

	function canonical(value) {
		return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
	}

	function pretty(value) {
		var c = canonical(value);
		return c.slice(0, 3) + "-" + c.slice(3);
	}

	function loadData() {
		if (!dataPromise) {
			dataPromise = fetch(FILE, { cache: "no-cache" })
				.then(function (res) { return res.ok ? res.json() : { codes: [] }; })
				.catch(function () { return { codes: [] }; });
		}
		return dataPromise;
	}

	function sha256hex(text) {
		if (!(window.crypto && window.crypto.subtle && window.TextEncoder)) {
			return Promise.reject(new Error("subtle unavailable"));
		}
		return window.crypto.subtle
			.digest("SHA-256", new TextEncoder().encode(text))
			.then(function (buf) {
				return Array.from(new Uint8Array(buf))
					.map(function (b) { return ("0" + b.toString(16)).slice(-2); })
					.join("");
			});
	}

	function today() {
		return new Date().toISOString().slice(0, 10);
	}

	function validate(input) {
		var code = canonical(input);
		if (code.length < 6) { return Promise.resolve(null); }
		return Promise.all([loadData(), sha256hex(code)]).then(function (out) {
			var data = out[0];
			var hash = out[1];
			var hit = (data.codes || []).filter(function (c) { return c.h === hash; })[0];
			if (!hit) { return null; }
			if (hit.exp && hit.exp < today()) { return null; }
			return { code: pretty(code), pct: Number(hit.pct) || 0, exp: hit.exp || "" };
		}).catch(function () { return null; });
	}

	function store() {
		try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
	}

	function restore() {
		try {
			var saved = JSON.parse(localStorage.getItem(KEY) || "null");
			if (saved && saved.code) { state = saved; }
		} catch (e) {}
	}

	function paint() {
		if (!banner) { return; }
		var es = (document.documentElement.lang || "es").slice(0, 2) === "es";
		banner.hidden = false;
		banner.textContent = "";
		if (state.pct) {
			banner.appendChild(document.createTextNode(
				(es ? "Código " + state.code + " aplicado: " + state.pct + "% de descuento"
				    : "Code " + state.code + " applied: " + state.pct + "% off") +
				(state.exp ? (es ? " · hasta " : " · until ") + state.exp : "") + " "
			));
			var clear = document.createElement("button");
			clear.type = "button";
			clear.className = "works-coupon__clear";
			clear.textContent = es ? "Quitar" : "Remove";
			clear.addEventListener("click", function (event) {
				event.stopPropagation();
				apply(null);
			});
			banner.appendChild(clear);
		} else {
			banner.textContent = es
				? "¿Tenés un código de descuento? Se ingresa al confirmar la compra."
				: "Have a discount code? Enter it when you check out.";
		}
	}

	function mount() {
		var bar = document.querySelector(".works-filters");
		if (!bar) { return; }
		banner = document.createElement("p");
		banner.className = "works-fx-note works-coupon";
		banner.hidden = true;
		bar.parentNode.insertBefore(banner, bar.nextSibling);
		paint();
	}

	function apply(record) {
		state = record ? { code: record.code, pct: record.pct, exp: record.exp } : { code: "", pct: 0, exp: "" };
		store();
		paint();
		document.dispatchEvent(new CustomEvent("inkcoupon:change"));
		return state;
	}

	function fromUrl() {
		var match = /[?&]code=([^&#]+)/.exec(window.location.search);
		if (!match) { return Promise.resolve(null); }
		return validate(decodeURIComponent(match[1]));
	}

	window.INK_COUPON = {
		pct: function () { return state.pct; },
		code: function () { return state.code; },
		validate: validate,
		apply: apply,
		clear: function () { return apply(null); },
		formatUsd: function (usd) {
			var value = Number(usd) * (1 - state.pct / 100);
			var rounded = Math.round(value * 100) / 100;
			return (window.INK_PRICES && window.INK_PRICES.currency ? window.INK_PRICES.currency : "USD") + " " +
				(rounded % 1 === 0 ? String(rounded) : rounded.toFixed(2));
		}
	};

	restore();
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", mount);
	} else {
		mount();
	}

	fromUrl().then(function (record) {
		if (record) { apply(record); }
		else if (state.code) {
			validate(state.code).then(function (again) {
				if (!again) { apply(null); }
				else { apply(again); }
			});
		}
	});

	new MutationObserver(function () { paint(); })
		.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
