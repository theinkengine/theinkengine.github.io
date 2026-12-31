/*
 * Colecciones — render compartido de tarjetas de colección.
 * Lee window.COLLECTIONS y window.WORKS (assets/js/works-data.js) y pinta
 * cualquier contenedor con [data-collections]. Cada tarjeta enlaza a la
 * subpágina de la colección: galeria/<id>.html.
 */
(function () {
	"use strict";

	function currentLang() {
		return document.documentElement.lang === "en" ? "en" : "es";
	}

	function pick(value, lang) {
		if (value && typeof value === "object") {
			return value[lang] || value.es || value.en || "";
		}
		return value || "";
	}

	function dict(key, fallback) {
		var value = (window.INK_CURRENT_DICT || {})[key];
		return value !== undefined && value !== null && value !== "" ? value : fallback;
	}

	function list() {
		return Array.isArray(window.COLLECTIONS) ? window.COLLECTIONS : [];
	}

	function works() {
		return Array.isArray(window.WORKS) ? window.WORKS : [];
	}

	function has(id) {
		return list().some(function (col) { return col && col.id === id; });
	}

	function workCollection(work) {
		if (!work) { return ""; }
		var id = work.collection;
		return id && has(id) ? id : "";
	}

	function count(id) {
		var n = 0;
		works().forEach(function (work) {
			if (workCollection(work) === id) { n += 1; }
		});
		return n;
	}

	function isUpcoming(col) {
		if (!col) { return false; }
		return col.status === "upcoming" || count(col.id) === 0;
	}

	function indexOf(id) {
		var arr = list();
		for (var i = 0; i < arr.length; i++) {
			if (arr[i] && arr[i].id === id) { return i; }
		}
		return -1;
	}

	function countLabel(n, lang) {
		if (n === 1) {
			return dict("collection_count_one", lang === "en" ? "1 work" : "1 obra");
		}
		var template = dict("collection_count_many", lang === "en" ? "{n} works" : "{n} obras");
		return String(template).replace("{n}", String(n));
	}

	function pad(n) {
		return (n < 10 ? "0" : "") + n;
	}

	function href(id) {
		var inGalleryDir = /\/galeria\//.test(window.location.pathname || "");
		return inGalleryDir ? id + ".html" : "galeria/" + id + ".html";
	}

	function buildCard(col, opts) {
		opts = opts || {};
		var lang = opts.lang || currentLang();
		var index = typeof opts.index === "number" ? opts.index : indexOf(col.id);
		var n = count(col.id);
		var upcoming = isUpcoming(col);
		var name = pick(col.name, lang);
		var description = pick(col.description, lang);
		var upcomingLabel = dict("collection_upcoming", lang === "en" ? "Coming soon" : "Próximamente");
		var viewLabel = dict(
			upcoming ? "collection_view_upcoming" : "collection_view",
			upcoming
				? (lang === "en" ? "Discover the series" : "Conocer la serie")
				: (lang === "en" ? "View collection" : "Ver colección")
		);
		var active = opts.active === col.id;
		var stateLabel = upcoming ? upcomingLabel : countLabel(n, lang);

		var article = document.createElement("article");
		article.className = "collection-card" + (active ? " is-active" : "") + (upcoming ? " is-upcoming" : "");
		article.dataset.collection = col.id;

		var link = document.createElement("a");
		link.className = "collection-card__link";
		link.href = href(col.id);
		if (active) { link.setAttribute("aria-current", "true"); }
		link.setAttribute("aria-label", name + ": " + stateLabel + ". " + viewLabel);

		var media = document.createElement("figure");
		media.className = "collection-card__media";
		if (col.cover) {
			var picture = document.createElement("picture");
			var source = document.createElement("source");
			source.type = "image/webp";
			source.srcset = col.cover + "-480.webp 480w, " + col.cover + "-960.webp 960w, " + col.cover + "-1440.webp 1440w";
			source.sizes = "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 40vw";
			var image = document.createElement("img");
			image.src = col.cover + "-960.jpg";
			image.alt = pick(col.coverAlt, lang);
			image.width = col.coverW || 960;
			image.height = col.coverH || 640;
			image.loading = "lazy";
			image.decoding = "async";
			picture.appendChild(source);
			picture.appendChild(image);
			media.appendChild(picture);
		} else {
			var placeholder = document.createElement("div");
			placeholder.className = "collection-card__placeholder";
			placeholder.setAttribute("aria-hidden", "true");
			var mark = document.createElement("span");
			mark.className = "collection-card__placeholder-mark";
			mark.textContent = upcoming ? upcomingLabel : name;
			var label = document.createElement("span");
			label.className = "collection-card__placeholder-label";
			label.textContent = upcoming ? name : dict("collection_label", lang === "en" ? "Collection" : "Colección");
			placeholder.appendChild(mark);
			placeholder.appendChild(label);
			media.appendChild(placeholder);
		}
		if (upcoming && col.cover) {
			var badge = document.createElement("span");
			badge.className = "collection-card__badge";
			badge.setAttribute("aria-hidden", "true");
			badge.textContent = upcomingLabel;
			media.appendChild(badge);
		}

		var body = document.createElement("div");
		body.className = "collection-card__body";

		var meta = document.createElement("p");
		meta.className = "collection-card__meta";
		var idx = document.createElement("span");
		idx.className = "collection-card__index";
		idx.textContent = pad(index + 1);
		var cnt = document.createElement("span");
		cnt.className = "collection-card__count";
		cnt.textContent = "\u00b7 " + stateLabel;
		meta.appendChild(idx);
		meta.appendChild(cnt);

		var title = document.createElement("h3");
		title.className = "collection-card__name";
		title.textContent = name;

		var desc = document.createElement("p");
		desc.className = "collection-card__desc";
		desc.textContent = description;

		var cta = document.createElement("span");
		cta.className = "collection-card__cta";
		cta.appendChild(document.createTextNode(viewLabel + " "));
		var arrow = document.createElement("span");
		arrow.className = "collection-card__arrow";
		arrow.setAttribute("aria-hidden", "true");
		arrow.textContent = "\u2192";
		cta.appendChild(arrow);

		body.appendChild(meta);
		body.appendChild(title);
		body.appendChild(desc);
		body.appendChild(cta);
		link.appendChild(media);
		link.appendChild(body);
		article.appendChild(link);
		return article;
	}

	function render() {
		var lang = currentLang();
		document.querySelectorAll("[data-collections]").forEach(function (container) {
			var active = container.dataset.activeCollection || "";
			container.innerHTML = "";
			list().forEach(function (col, i) {
				container.appendChild(buildCard(col, { lang: lang, index: i, active: active }));
			});
		});
	}

	window.INK_COLLECTIONS = {
		list: list,
		has: has,
		count: count,
		isUpcoming: isUpcoming,
		indexOf: indexOf,
		workCollection: workCollection,
		countLabel: countLabel,
		pick: pick,
		buildCard: buildCard,
		render: render,
		href: href
	};

	render();

	var lastLang = currentLang();
	new MutationObserver(function () {
		var lang = currentLang();
		if (lang === lastLang) { return; }
		lastLang = lang;
		render();
	}).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
