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

	function cacheTag() {
		var d = new Date();
		return d.getUTCFullYear() + ("0" + (d.getUTCMonth() + 1)).slice(-2) +
			("0" + d.getUTCDate()).slice(-2) + ("0" + d.getUTCHours()).slice(-2);
	}

	function loadData() {
		if (!dataPromise) {
			dataPromise = fetch(FILE + "?v=" + cacheTag(), { cache: "no-cache" })
				.then(function (res) { return res.ok ? res.json() : { codes: [] }; })
				.catch(function () { return { codes: [] }; });
		}
		return dataPromise;
	}

	function toBytes(text) {
		if (window.TextEncoder) { return Array.from(new TextEncoder().encode(text)); }
		var out = [];
		for (var i = 0; i < text.length; i++) {
			var c = text.charCodeAt(i);
			out.push(c & 0xff);
		}
		return out;
	}

	function sha256Fallback(bytes) {
		var K = [
			0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
			0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
			0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
			0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
			0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
			0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
			0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
			0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
		];
		var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
		var len = bytes.length;
		var withOne = bytes.concat([0x80]);
		while (withOne.length % 64 !== 56) { withOne.push(0); }
		var bits = len * 8;
		var hi = Math.floor(bits / 0x100000000);
		var lo = bits >>> 0;
		withOne.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
		withOne.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
		var w = new Array(64);
		for (var off = 0; off < withOne.length; off += 64) {
			for (var i = 0; i < 16; i++) {
				w[i] = (withOne[off + i * 4] << 24) | (withOne[off + i * 4 + 1] << 16) |
					(withOne[off + i * 4 + 2] << 8) | withOne[off + i * 4 + 3];
			}
			for (i = 16; i < 64; i++) {
				var x = w[i - 15], y = w[i - 2];
				var s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
				var s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
				w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
			}
			var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
			for (i = 0; i < 64; i++) {
				var S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
				var ch = (e & f) ^ (~e & g);
				var t1 = (h + S1 + ch + K[i] + w[i]) | 0;
				var S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
				var maj = (a & b) ^ (a & c) ^ (b & c);
				var t2 = (S0 + maj) | 0;
				h = g; g = f; f = e; e = (d + t1) | 0;
				d = c; c = b; b = a; a = (t1 + t2) | 0;
			}
			H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
			H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
		}
		return H.map(function (v) { return ("00000000" + (v >>> 0).toString(16)).slice(-8); }).join("");
	}

	function sha256hex(text) {
		var bytes = toBytes(text);
		if (!(window.crypto && window.crypto.subtle)) {
			return Promise.resolve(sha256Fallback(bytes));
		}
		return window.crypto.subtle
			.digest("SHA-256", new Uint8Array(bytes))
			.then(function (buf) {
				return Array.from(new Uint8Array(buf))
					.map(function (b) { return ("0" + b.toString(16)).slice(-2); })
					.join("");
			})
			.catch(function () { return sha256Fallback(bytes); });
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
