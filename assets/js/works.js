(function () {
	"use strict";

	function formatUsd(value) {
		if (typeof value !== "number" || !isFinite(value)) { return ""; }
		var text = Math.round(value * 100) / 100 === Math.round(value) ? String(Math.round(value)) : String(Math.round(value * 100) / 100);
		return currencyPrefix() + text;
	}

	function currencyPrefix() {
		var table = window.INK_PRICES || {};
		return (table.currency || "USD") + " ";
	}

	function applyPriceTable() {
		var table = window.INK_PRICES;
		if (!table || !table.works || !window.WORKS) { return; }
		window.WORKS.forEach(function (work) {
			var entry = table.works[String(work.id)];
			if (!entry || typeof entry.list !== "number" || typeof entry.final !== "number") { return; }
			var listText = formatUsd(entry.list);
			var finalText = formatUsd(entry.final);
			work.listPrice = { es: listText, en: listText };
			work.price = { es: finalText, en: finalText };
			work.listPriceValue = entry.list;
			work.priceValue = entry.final;
			work.onSale = entry.final < entry.list;
		});
	}

	applyPriceTable();

	var works = window.WORKS || [];
	var ASSET_V = "28dd7fa7";
	var grid = document.getElementById("works-grid");
	var dialog = document.getElementById("works-lightbox");
	var yearEl = document.getElementById("year");
	if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }
	if (!grid || !dialog || !works.length) { return; }

	/* Cada subpágina de colección declara su id en #works-grid[data-collection]. */
	var pageCollection = grid.getAttribute("data-collection") || "";
	var current = 0;
	var visible = [];
	var trigger = null;

	function currentLang() {
		return document.documentElement.lang === "en" ? "en" : "es";
	}

	function pick(value, lang) {
		if (value && typeof value === "object") {
			return value[lang] || value.es || value.en || "";
		}
		return value || "";
	}

	function pad(n) { return (n < 10 ? "0" : "") + n; }

	function dict(key, fallback) {
		var value = (window.INK_CURRENT_DICT || {})[key];
		return value !== undefined && value !== null && value !== "" ? value : fallback;
	}

	var TAG_LABELS = {
		status: {
			disponible: { es: "Disponible", en: "Available" },
			reservado: { es: "Reservado", en: "Reserved" },
			vendido: { es: "Vendido", en: "Sold" }
		},
		technique: {
			acuarela: { es: "Acuarela", en: "Watercolor" },
			oleo: { es: "Óleo", en: "Oil" },
			pastel: { es: "Pastel", en: "Pastel" },
			digital: { es: "Digital", en: "Digital" },
			mixta: { es: "Mixta", en: "Mixed media" }
		},
		subject: {
			marina: { es: "Marina", en: "Seascape" },
			maquinaria: { es: "Maquinaria", en: "Machinery" },
			botanica: { es: "Botánica", en: "Botanical" }
		}
	};

	var CLOSED_STATUSES = { reservado: true, vendido: true };
	var filters = { status: "", technique: "" };

	function filteredIndices() {
		var result = [];
		works.forEach(function (work, i) {
			if (pageCollection && work.collection !== pageCollection) { return; }
			if (filters.status && work.status !== filters.status) { return; }
			if (filters.technique && work.technique !== filters.technique) { return; }
			result.push(i);
		});
		return result;
	}

	function updateFilterButtons() {
		document.querySelectorAll(".works-filter").forEach(function (btn) {
			var ft = btn.dataset.filter;
			if (!ft || ft === "fx") { return; }
			var val = btn.dataset.value || "";
			var active = ft === "all"
				? (!filters.status && !filters.technique)
				: (filters[ft] === val);
			btn.classList.toggle("is-active", active);
		});
	}

	/* En las subpáginas (/galeria/*.html) los assets de obra se resuelven con "../". */
	var ASSET_BASE = /(^|\/)galeria\//.test(window.location.pathname) ? "../" : "";

	function asset(url) { return ASSET_BASE + url + "?v=" + ASSET_V; }

	function tagLabel(category, value, lang) {
		if (!value) { return ""; }
		var key = "tag_" + category + "_" + value;
		var fromDict = (window.INK_CURRENT_DICT || {})[key];
		if (fromDict) { return fromDict; }
		var labels = TAG_LABELS[category] && TAG_LABELS[category][value];
		return labels ? (labels[lang] || labels.es) : value;
	}

	function buildTags(work, lang) {
		var wrap = document.createElement("span");
		wrap.className = "work-tags";
		[
			["status", work.status],
			["technique", work.technique],
			["subject", work.subject]
		].forEach(function (pair) {
			var value = pair[1];
			if (!value) { return; }
			var tag = document.createElement("span");
			tag.className = "work-tag work-tag--" + pair[0] + " work-tag--" + value;
			tag.textContent = tagLabel(pair[0], value, lang);
			wrap.appendChild(tag);
		});
		return wrap.childNodes.length ? wrap : null;
	}

	function buildCommerce(work, lang) {
		if (!work.onSale || !work.price || !work.listPrice) { return null; }
		var wrap = document.createElement("div");
		wrap.className = "work-commerce";
		var label = document.createElement("span");
		label.className = "work-sale-label";
		label.textContent = dict("sale_christmas", lang === "en" ? "Christmas Discount" : "Descuento de Navidad");
		var price = document.createElement("p");
		price.className = "work-price";
		var oldPrice = document.createElement("span");
		oldPrice.className = "work-price__old";
		oldPrice.textContent = pick(work.listPrice, lang);
		oldPrice.setAttribute("aria-label", dict("price_original", lang === "en" ? "Original price" : "Precio original") + ": " + pick(work.listPrice, lang));
		var nowPrice = document.createElement("span");
		nowPrice.className = "work-price__now";
		nowPrice.textContent = pick(work.price, lang);
		nowPrice.setAttribute("aria-label", dict("price_final", lang === "en" ? "Final price" : "Precio final") + ": " + pick(work.price, lang));
		price.appendChild(oldPrice);
		price.appendChild(nowPrice);
		if (window.INK_FX && window.INK_FX.show() && work.priceValue) {
			var ars = document.createElement("span");
			ars.className = "work-price__ars";
			ars.textContent = "\u2248 " + window.INK_FX.format(work.priceValue);
			price.appendChild(ars);
		}
		wrap.appendChild(label);
		wrap.appendChild(price);
		return wrap;
	}

	function buildPalette(work, lang) {
		if (!work.palette || !work.palette.length) { return null; }
		var wrap = document.createElement("div");
		wrap.className = "work-palette";
		wrap.setAttribute("role", "img");
		wrap.setAttribute("aria-label", dict("palette_label", lang === "en" ? "Artwork palette" : "Paleta de la obra") + ": " + work.palette.join(", "));
		work.palette.forEach(function (color) {
			var dot = document.createElement("span");
			dot.className = "work-palette__dot";
			dot.style.setProperty("--swatch", color);
			wrap.appendChild(dot);
		});
		return wrap;
	}

	function srcset(base) {
		return asset(base + "-480.webp") + " 480w, " + asset(base + "-960.webp") + " 960w, " + asset(base + "-1440.webp") + " 1440w";
	}

	function detailsFor(work, lang, extended) {
		var parts = [pick(work.medium, lang), pick(work.dimensions, lang)];
		if (extended) {
			parts.push(pick(work.paper, lang));
			parts.push(work.year);
		}
		return parts.filter(Boolean).join(" · ");
	}

	function buildGrid() {
		var lang = currentLang();
		grid.innerHTML = "";
		var indices = filteredIndices();
		visible = indices.slice();
		if (indices.length === 1) { grid.classList.add("works-grid--single"); }
		else { grid.classList.remove("works-grid--single"); }
		indices.forEach(function (index, i) {
			var work = works[index];
			var figure = document.createElement("figure");
			var link = document.createElement("a");
			var picture = document.createElement("picture");
			var source = document.createElement("source");
			var image = document.createElement("img");
			var cap = document.createElement("figcaption");
			var num = document.createElement("span");
			var title = document.createElement("span");

			link.href = asset(work.src + "-1440.webp");
			link.className = "work";
			link.dataset.index = String(index);
			link.setAttribute("aria-label", (lang === "en" ? "Open " : "Abrir ") + pick(work.title, lang));

			source.type = "image/webp";
			source.srcset = srcset(work.src);
			source.sizes = indices.length === 1 ? "(max-width: 759px) 100vw, 960px" : "(max-width: 759px) 100vw, 47vw";

			image.src = asset(work.src + "-960.jpg");
			image.alt = pick(work.alt, lang);
			image.width = work.w;
			image.height = work.h;
			image.loading = i === 0 ? "eager" : "lazy";
			image.decoding = "async";
			if (i === 0) { image.fetchPriority = "high"; }

			num.className = "num";
			num.textContent = pad(index + 1);
			title.className = "title";
			title.textContent = pick(work.title, lang);

			cap.appendChild(num);
			cap.appendChild(title);
			if (work.year) {
				var year = document.createElement("span");
				year.className = "year";
				year.textContent = work.year;
				cap.appendChild(year);
			}

			var detailsText = detailsFor(work, lang, false);
			if (detailsText) {
				var details = document.createElement("span");
				details.className = "meta";
				details.textContent = detailsText;
				cap.appendChild(details);
			}

			var commerce = buildCommerce(work, lang);
			if (commerce) { cap.appendChild(commerce); }
			var palette = buildPalette(work, lang);
			if (palette) { cap.appendChild(palette); }

			var acquire = document.createElement("button");
			acquire.type = "button";
			acquire.className = "work-acquire";
			acquire.dataset.index = String(index);
			acquire.setAttribute("aria-haspopup", "dialog");
			acquire.textContent = dict("gallery_cta", lang === "en" ? "Buy" : "Comprar");
			if (CLOSED_STATUSES[work.status]) {
				acquire.disabled = true;
				acquire.classList.add("work-acquire--closed");
				acquire.setAttribute("aria-disabled", "true");
				acquire.title = tagLabel("status", work.status, lang);
			}
			var tagList = buildTags(work, lang);
			if (tagList) { cap.appendChild(tagList); }
			cap.appendChild(acquire);

			picture.appendChild(source);
			picture.appendChild(image);
			link.appendChild(picture);
			figure.appendChild(link);
			figure.appendChild(cap);
			grid.appendChild(figure);
		});
		if (indices.length === 0) {
			var empty = document.createElement("p");
			empty.className = "works-empty";
			empty.textContent = dict("filter_empty", lang === "en" ? "No works match these filters." : "No hay obras con estos filtros.");
			grid.appendChild(empty);
		}
	}

	function render(position) {
		if (!visible.length) { return; }
		current = ((position % visible.length) + visible.length) % visible.length;
		var workIndex = visible[current];
		var work = works[workIndex];
		var lang = currentLang();
		img.src = asset(work.src + "-1440.webp");
		img.alt = pick(work.alt, lang);
		img.width = work.w;
		img.height = work.h;
		caption.textContent = pick(work.title, lang);
		var meta = document.createElement("span");
		meta.className = "meta";
		meta.textContent = detailsFor(work, lang, true);
		caption.appendChild(meta);
		var commerce = buildCommerce(work, lang);
		if (commerce) { caption.appendChild(commerce); }
		var palette = buildPalette(work, lang);
		if (palette) { caption.appendChild(palette); }
		var tagList = buildTags(work, lang);
		if (tagList) { caption.appendChild(tagList); }
		if (work.note) {
			var note = document.createElement("span");
			note.className = "work-note";
			note.textContent = pick(work.note, lang);
			caption.appendChild(note);
		}
		counter.textContent = pad(current + 1) + " / " + pad(visible.length);
	}

	function open(index, opener) {
		trigger = opener;
		var position = visible.indexOf(index);
		if (position < 0) {
			visible = filteredIndices();
			position = visible.indexOf(index);
		}
		render(position);
		if (window.INK_ANALYTICS) {
			var workIndex = visible[current];
			var work = works[workIndex];
			window.INK_ANALYTICS.track("gallery_open", {
				work: pick(work.title, currentLang()),
				work_index: workIndex,
				collection: pageCollection
			});
		}
		if (typeof dialog.showModal === "function") { dialog.showModal(); }
		else { dialog.setAttribute("open", ""); }
	}

	function openAcquisition(index, opener) {
		var work = works[index];
		if (!work) { return; }
		if (CLOSED_STATUSES[work.status]) { return; }
		if (window.INK_ANALYTICS) {
			window.INK_ANALYTICS.track("gallery_inquire", {
				work: pick(work.title, currentLang()),
				work_index: index,
				collection: pageCollection
			});
		}
		document.dispatchEvent(new CustomEvent("ink:acquire", {
			detail: { index: index, work: work, opener: opener }
		}));
	}

	var img = dialog.querySelector("img");
	var caption = dialog.querySelector("figcaption");
	var counter = dialog.querySelector(".counter");

	grid.addEventListener("click", function (event) {
		var acquire = event.target.closest("button.work-acquire");
		if (acquire) {
			event.preventDefault();
			openAcquisition(Number(acquire.dataset.index), acquire);
			return;
		}
		var link = event.target.closest("a.work");
		if (!link) { return; }
		event.preventDefault();
		open(Number(link.dataset.index), link);
	});

	dialog.querySelector(".prev").addEventListener("click", function () { render(current - 1); });
	dialog.querySelector(".next").addEventListener("click", function () { render(current + 1); });
	dialog.querySelector(".close").addEventListener("click", function () { dialog.close(); });

	dialog.addEventListener("keydown", function (event) {
		if (event.key === "ArrowLeft") { render(current - 1); }
		if (event.key === "ArrowRight") { render(current + 1); }
	});

	dialog.addEventListener("click", function (event) {
		if (event.target === dialog) { dialog.close(); }
	});

	dialog.addEventListener("close", function () {
		if (trigger && document.body.contains(trigger)) { trigger.focus(); }
	});

	document.addEventListener("inkfx:change", function () {
		buildGrid();
		if (dialog.open) { render(current); }
	});
	document.addEventListener("inkfx:ready", function () {
		buildGrid();
		if (dialog.open) { render(current); }
	});

	var lastLang = currentLang();
	var filterBar = document.querySelector(".works-filters");
	if (filterBar) {
		filterBar.addEventListener("click", function (event) {
			var btn = event.target.closest("button.works-filter");
			if (!btn) { return; }
			var type = btn.dataset.filter;
			if (!type || type === "fx") { return; }
			var value = btn.dataset.value || "";
			if (type === "all") {
				filters.status = "";
				filters.technique = "";
			} else {
				if (filters[type] === value) { filters[type] = ""; }
				else { filters[type] = value; }
			}
			updateFilterButtons();
			buildGrid();
		});
	}

	updateFilterButtons();
	buildGrid();

	new MutationObserver(function () {
		var lang = currentLang();
		if (lang === lastLang) { return; }
		lastLang = lang;
		updateFilterButtons();
		buildGrid();
		if (dialog.open) { render(current); }
	}).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
