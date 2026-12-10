(function () {
	"use strict";

	var CACHE_KEY = "ink_fx_mep_v1";
	var PREF_KEY = "ink_fx_show_v1";
	var TTL = 12 * 60 * 60 * 1000;
	var FALLBACK = 1675;
	var TIMEOUT = 6000;
	var state = { rate: FALLBACK, ts: 0, show: readPref() };

	function readPref() {
		try {
			var v = localStorage.getItem(PREF_KEY);
			if (v === "1" || v === "0") { return v === "1"; }
		} catch (e) {}
		return (document.documentElement.lang || "es").slice(0, 2) === "es";
	}

	function writePref() {
		try { localStorage.setItem(PREF_KEY, state.show ? "1" : "0"); } catch (e) {}
	}

	function readCache() {
		try {
			var raw = localStorage.getItem(CACHE_KEY);
			if (!raw) { return; }
			var data = JSON.parse(raw);
			if (data && data.rate > 0 && Date.now() - data.ts < TTL) {
				state.rate = data.rate;
				state.ts = data.ts;
			}
		} catch (e) {}
	}

	function writeCache(rate) {
		state.rate = rate;
		state.ts = Date.now();
		try { localStorage.setItem(CACHE_KEY, JSON.stringify({ rate: rate, ts: state.ts })); } catch (e) {}
	}

	function fetchJson(url) {
		return new Promise(function (resolve, reject) {
			var ctrl = typeof AbortController === "function" ? new AbortController() : null;
			var timer = setTimeout(function () { if (ctrl) { ctrl.abort(); } reject(new Error("timeout")); }, TIMEOUT);
			fetch(url, { signal: ctrl ? ctrl.signal : undefined, cache: "no-store" })
				.then(function (res) { return res.ok ? res.json() : Promise.reject(new Error("http " + res.status)); })
				.then(function (data) { clearTimeout(timer); resolve(data); })
				.catch(function (err) { clearTimeout(timer); reject(err); });
		});
	}

	function loadRate() {
		readCache();
		if (Date.now() - state.ts < TTL) { return Promise.resolve(); }
		return fetchJson("https://dolarapi.com/v1/dolares/bolsa")
			.catch(function () { return fetchJson("https://dolarapi.com/v1/dolares/blue"); })
			.then(function (data) {
				var rate = Number(data && (data.venta || data.compra));
				if (rate > 0) { writeCache(rate); }
			})
			.catch(function () {});
	}

	function round(value) {
		var step = value >= 200000 ? 1000 : 500;
		return Math.round(value / step) * step;
	}

	var fmt = null;
	try {
		fmt = new Intl.NumberFormat("es-AR", {
			style: "currency",
			currency: "ARS",
			currencyDisplay: "code",
			maximumFractionDigits: 0
		});
	} catch (e) {}

	function format(usd) {
		var value = Number(usd) * state.rate;
		if (!isFinite(value) || value <= 0) { return ""; }
		if (fmt) { return fmt.format(round(value)); }
		return "ARS " + round(value).toLocaleString("es-AR");
	}

	function isEs() { return (document.documentElement.lang || "es").slice(0, 2) === "es"; }

	function label() {
		if (isEs()) {
			return state.show ? "≈ Pesos" : "Ver en pesos";
		}
		return state.show ? "≈ Pesos" : "Show in ARS";
	}

	var toggle = null;
	var note = null;

	function paint() {
		if (toggle) {
			toggle.textContent = label();
			toggle.setAttribute("aria-pressed", state.show ? "true" : "false");
			toggle.title = isEs()
				? "Muestra el precio aproximado en pesos al dólar MEP del día"
				: "Shows the approximate price in Argentine pesos at today's MEP rate";
		}
		if (note) {
			note.textContent = isEs()
				? "Pesos a valor MEP del día, solo como referencia. El cobro se realiza en USD."
				: "Pesos at today's MEP rate, reference only. Payment is charged in USD.";
			note.hidden = !state.show;
		}
	}

	function emit(name) {
		document.dispatchEvent(new CustomEvent(name));
	}

	function mount() {
		var bar = document.querySelector(".works-filters");
		if (!bar) { return; }
		toggle = document.createElement("button");
		toggle.type = "button";
		toggle.className = "works-filter fx-toggle";
		toggle.dataset.fx = "toggle";
		toggle.addEventListener("click", function (event) {
			event.stopPropagation();
			state.show = !state.show;
			writePref();
			paint();
			emit("inkfx:change");
		});
		bar.appendChild(toggle);
		note = document.createElement("p");
		note.className = "works-fx-note";
		bar.parentNode.insertBefore(note, bar.nextSibling);
		paint();
	}

	window.INK_FX = {
		format: format,
		show: function () { return state.show; },
		rate: function () { return state.rate; },
		refresh: function () { return loadRate().then(function () { emit("inkfx:ready"); }); }
	};

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", mount);
	} else {
		mount();
	}

	loadRate().then(function () { emit("inkfx:ready"); });

	new MutationObserver(function () { paint(); })
		.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
