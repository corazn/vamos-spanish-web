/* Renders the page from content.js (window.SITE).
   You normally don't need to edit this file — edit content.js instead. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) {
    document.body.insertAdjacentHTML("afterbegin",
      '<p style="background:#c00;color:#fff;padding:12px;margin:0">content.js has an error — check for a missing comma or quote.</p>');
    return;
  }

  /* ---------- helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, S);
  }
  // <img> that turns into a labelled placeholder if the file is missing
  function img(src, alt) {
    var wrapFallback = function (image) {
      var ph = el("div", { class: "ph", text: "Thêm ảnh: " + src });
      image.replaceWith(ph);
    };
    var image = el("img", { src: src, alt: alt || "", loading: "lazy" });
    image.addEventListener("error", function () { wrapFallback(image); });
    return image;
  }
  function logo(withTag, image) {
    var box = el("span", { class: "logo" });
    var src = image || S.logoImage;
    if (src) {
      box.appendChild(el("img", { src: src, alt: "VAMOS" }));
      return box;
    }
    box.appendChild(el("span", { class: "logo__word", html: "¡vam<span class=\"logo__o\"></span>s!" }));
    if (withTag && S.logoTagline) box.appendChild(el("span", { class: "logo__tag", text: S.logoTagline }));
    return box;
  }

  var ICONS = {
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.1 23.7v-8H6.6V12h2.5v-1.6c0-4.1 1.8-6 5.9-6 .8 0 2.1.2 2.6.3v3.3h-1.4c-1.4 0-2 .6-2 2.1V12h3.3l-.6 3.7h-2.7v8.2A12 12 0 1 0 9.1 23.7Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.5 0h3.9c.1 1.5.6 3.1 1.8 4.2 1.1 1.1 2.7 1.6 4.2 1.8v4c-1.4 0-2.9-.3-4.2-1-.6-.3-1.1-.6-1.6-.9v8.7c-.1 1.4-.5 2.8-1.4 3.9a7 7 0 0 1-5.9 3.2 7 7 0 0 1-7.7-6.7v-1.5a7 7 0 0 1 8.7-6.7v4.4a3.2 3.2 0 0 0-4.4 3.7c.2 1.6 1.8 3 3.5 2.9 1.1 0 2.2-.7 2.8-1.6.2-.3.4-.7.4-1.1.1-1.8.1-3.6.1-5.4V0Z"/></svg>',
    threads: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M17.5 8.5C16.6 5.4 14.5 4 11.9 4 7.6 4 5 7 5 12s2.6 8 6.9 8c3.6 0 6.1-2 6.1-4.9 0-3.8-4.5-4.6-7.5-4-1.7.4-2.5 1.4-2.5 2.5 0 1.3 1.1 2.3 2.8 2.3 2.6 0 3.9-2 3.9-5.4"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-4.8.5-4.8s0-3.2-.5-4.8ZM9.7 15.1V8.9l5.8 3.1-5.8 3.1Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  };
  var ACC_ICONS = {
    degree: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="m12 6 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5L11 8l1-2ZM8 14l-2 7 3-1.5L11 22l1-7M16 14l2 7-3-1.5L13 22"/></svg>',
    teacher: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="7" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/><circle cx="5" cy="20" r="1.5"/><circle cx="19" cy="20" r="1.5"/></svg>',
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12h18M11 12v2h2v-2"/></svg>',
    language: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3 4h12v9H8l-3 3v-3H3V4Z"/><path d="M15 8h6v9h-2v3l-3-3h-4v-2"/><text x="5" y="11.5" font-size="6" font-family="sans-serif" fill="currentColor" stroke="none" font-weight="700">ES</text></svg>',
  };
  /* ---------- start from empty slots ---------- */
  // index.html ships with these parts already built (by tools/prerender.mjs) so search
  // engines can read the content without running JavaScript. Empty them and build them
  // again here, so every button, slider and tab gets its click handlers.
  [
    "[data-logo]", "[data-nav]", "[data-cta]", "[data-herocols]", "[data-socials]",
    "[data-stats]", "[data-timeline]", "[data-cred] .cred__chips", "[data-teachers] .teachers__track",
    "[data-gallery]", "[data-program]", "[data-schedule]", "[data-feedback]", ".quotes__dots",
    "[data-workshop] .workshop__track",
  ].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (n) { n.innerHTML = ""; });
  });
  document.querySelectorAll(".lightbox").forEach(function (n) { n.remove(); });

  var CALENDAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  var CLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';

  /* ---------- meta ---------- */
  if (S.meta) {
    document.title = S.meta.title || document.title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", S.meta.description || "");
  }

  /* ---------- simple text slots ---------- */
  document.querySelectorAll("[data-text]").forEach(function (node) {
    var v = get(node.getAttribute("data-text"));
    if (v != null) node.textContent = v;
  });

  /* ---------- logos ---------- */
  document.querySelectorAll('[data-logo="small"]').forEach(function (n) { n.appendChild(logo(false)); });
  document.querySelectorAll('[data-logo="big"]').forEach(function (n) { n.appendChild(logo(true, S.logoImageCover)); });
  document.querySelectorAll('[data-logo="footer"]').forEach(function (n) { n.appendChild(logo(false, S.logoImageFooter)); });

  /* ---------- nav ---------- */
  var nav = document.getElementById("nav");
  document.querySelectorAll("[data-nav]").forEach(function (box) {
    (S.nav || []).forEach(function (item) {
      box.appendChild(el("a", { href: item.url || "#" + item.target, text: item.label }));
    });
  });
  var toggle = nav.querySelector(".nav__toggle");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  nav.querySelectorAll(".nav__menu a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("click", function (e) { if (!nav.contains(e.target)) setMenu(false); });

  // highlight the menu item of the section being read
  (function () {
    var links = nav.querySelectorAll("[data-nav] a");
    var sections = (S.nav || []).filter(function (item) { return item.target; }).map(function (item) { return document.getElementById(item.target); }).filter(Boolean);
    if (!sections.length) return;
    var ticking = false;
    function update() {
      ticking = false;
      var line = window.scrollY + 100;   // just below the floating nav (scroll-padding-top: 90px)
      var active = null;
      sections.forEach(function (s) { if (s.offsetTop <= line) active = s.id; });
      // the last section can be too short to reach the line, so pick it at the bottom of the page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) active = sections[sections.length - 1].id;
      links.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + active;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", update);
    update();
  })();

  /* ---------- buttons (nav + hero) ---------- */
  // { label, url } opens a link in a new tab; { label, target } jumps to a section
  function linkAttrs(item, attrs) {
    if (item.url) { attrs.href = item.url; attrs.target = "_blank"; attrs.rel = "noopener"; }
    else attrs.href = "#" + (item.target || "home");
    return attrs;
  }
  var navCta = document.querySelector("[data-navcta]");
  if (S.navCta && S.navCta.label) {
    Object.entries(linkAttrs(S.navCta, {})).forEach(function (kv) { navCta.setAttribute(kv[0], kv[1]); });
    navCta.textContent = S.navCta.label;
    navCta.hidden = false;
  }
  var ctaBox = document.querySelector("[data-cta]");
  [["ctaPrimary", "btn btn--primary"], ["ctaSecondary", "btn btn--ghost"]].forEach(function (b) {
    var item = get("hero." + b[0]);
    if (!item || !item.label) return;
    var a = el("a", linkAttrs(item, { class: b[1], text: item.label }));
    if (b[0] === "ctaPrimary") a.appendChild(el("span", { text: "→", "aria-hidden": "true" }));
    ctaBox.appendChild(a);
  });

  /* ---------- hero photo columns ---------- */
  (function () {
    var box = document.querySelector("[data-herocols]");
    var list = get("hero.photos") || [];
    if (!list.length) list = (get("classes.photos") || []).concat(get("workshop.images") || []);
    if (!list.length) { box.remove(); return; }
    var cols = [[], [], []];
    list.forEach(function (src, i) { cols[i % 3].push(src); });
    cols.forEach(function (srcs, c) {
      if (!srcs.length) srcs = list.slice(0, 1);
      // rotate each column's order a bit so neighbours don't line up, then repeat
      // until a column has at least 4 tiles, then duplicate for a seamless loop
      var set = srcs.slice(c % srcs.length).concat(srcs.slice(0, c % srcs.length));
      while (set.length < 4) set = set.concat(srcs);
      var track = el("div", { class: "hero__track" });
      set.concat(set).forEach(function (src) {
        track.appendChild(el("div", { class: "hero__tile" }, [img(src, "")]));
      });
      box.appendChild(el("div", { class: "hero__col" }, [track]));
    });
  })();

  /* ---------- socials ---------- */
  document.querySelectorAll("[data-socials]").forEach(function (box) {
    (S.socials || []).forEach(function (s) {
      var a = el("a", {
        class: "social social--" + s.type,
        href: s.url, target: "_blank", rel: "noopener", "aria-label": s.type,
      });
      function builtIn() {
        a.innerHTML = "";
        if (s.type === "zalo") a.appendChild(el("span", { text: "Zalo" }));
        else a.innerHTML = ICONS[s.type] || "";
      }
      if (s.icon) {
        // your own icon file; falls back to the built-in icon if the file is missing
        var icon = el("img", { src: s.icon, alt: "" });
        icon.addEventListener("error", builtIn);
        a.appendChild(icon);
      } else builtIn();
      box.appendChild(a);
    });
  });

  /* ---------- stats ---------- */
  var statsBox = document.querySelector("[data-stats]");
  (S.stats || []).forEach(function (s) {
    statsBox.appendChild(el("div", { class: "stat" }, [
      el("span", { class: "stat__num", text: s.number }),
      el("span", { class: "stat__label", text: s.label }),
    ]));
  });

  /* ---------- timeline ---------- */
  var tl = document.querySelector("[data-timeline]");
  var tlFill = el("li", { class: "timeline__fill", "aria-hidden": "true" });
  tl.appendChild(tlFill);
  // wraps numbers like 20.000 / 900 in <mark> so they stand out
  function highlightNumbers(text) {
    var p = el("p");
    text.split(/(\d{1,3}(?:\.\d{3})+|\d{3,})/).forEach(function (part, i) {
      p.appendChild(i % 2 ? el("mark", { text: part }) : document.createTextNode(part));
    });
    return p;
  }
  (get("about.timeline") || []).forEach(function (t, i) {
    tl.appendChild(el("li", { class: "tl-item reveal tl-item--" + (i % 2 ? "right" : "left") }, [
      el("span", { class: "tl-dot", "aria-hidden": "true" }),
      el("div", { class: "tl-card" }, [
        el("h3", { class: "tl-year", text: t.year }),
        highlightNumbers(t.text),
      ]),
    ]));
  });

  /* ---------- teacher credentials (chips) ---------- */
  (function () {
    var box = document.querySelector("[data-cred]");
    var chips = box.querySelector(".cred__chips");
    var pop = box.querySelector(".cred__pop");
    var list = get("teachers.items") || [];
    if (!list.length) { box.remove(); return; }
    var current = -1, lastPointer = "mouse";

    // one shared card, positioned under whichever chip is hovered / tapped
    function show(i, chip) {
      current = i;
      pop.querySelector(".cred__pop-title").textContent = list[i].title;
      pop.querySelector(".cred__pop-text").textContent = list[i].text;
      chips.querySelectorAll(".cred__chip").forEach(function (c, j) { c.classList.toggle("is-active", j === i); });
      var b = box.getBoundingClientRect(), c = chip.getBoundingClientRect();
      var w = pop.offsetWidth;
      var center = c.left + c.width / 2 - b.left;
      var left = Math.min(Math.max(center - w / 2, 0), b.width - w);
      pop.style.left = left + "px";
      pop.style.top = (c.bottom - b.top + 12) + "px";
      pop.style.setProperty("--ax", (center - left) + "px"); // arrow points at the chip
      pop.classList.add("is-shown");
    }
    function hide() {
      current = -1;
      pop.classList.remove("is-shown");
      chips.querySelectorAll(".cred__chip").forEach(function (c) { c.classList.remove("is-active"); });
    }

    list.forEach(function (item, i) {
      var chip = el("button", { class: "cred__chip", type: "button", "aria-describedby": "cred-pop" }, [
        el("span", { class: "cred__icon", html: ACC_ICONS[item.icon] || ACC_ICONS.degree }),
        el("span", { text: item.title }),
      ]);
      chip.addEventListener("pointerdown", function (e) { lastPointer = e.pointerType; });
      chip.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") show(i, chip); });
      chip.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hide(); });
      // keyboard focus only (a tap also focuses, but that's handled by click)
      chip.addEventListener("focus", function () { if (chip.matches(":focus-visible")) show(i, chip); });
      chip.addEventListener("blur", hide);
      // touch: tap toggles (mouse already handled by hover)
      chip.addEventListener("click", function () {
        if (lastPointer === "mouse") return;
        if (current === i) hide(); else show(i, chip);
      });
      chips.appendChild(chip);
    });
    chips.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    document.addEventListener("pointerdown", function (e) { if (!box.contains(e.target)) hide(); });
  })();

  /* ---------- teacher profile cards (scrolling row) ---------- */
  (function () {
    var box = document.querySelector("[data-teachers]");
    var track = box.querySelector(".teachers__track");
    var list = get("teachers.profiles") || [];
    if (!list.length) { box.remove(); return; }
    list.forEach(function (t) {
      var photo = img(t.photo, t.name);
      if (t.focus) photo.style.objectPosition = t.focus;
      // "|" in the bio separates the bullet points
      var creds = (t.bio || "").split("|").map(function (s) { return s.trim(); }).filter(Boolean);
      var card = el("article", { class: "tcard", "aria-label": t.name }, [
        el("div", { class: "tcard__photo" }, [photo]),
        el("div", { class: "tcard__body" }, [
          el("h3", { class: "tcard__name", text: t.name }),
          t.role ? el("span", { class: "tcard__badge", text: t.role }) : null,
          creds.length ? el("ul", { class: "tcard__creds" }, creds.map(function (c) { return el("li", { text: c }); })) : null,
        ]),
      ]);
      track.appendChild(card);
    });
    var btns = box.querySelectorAll(".round-btn");
    function step() {
      var c = track.querySelector(".tcard");
      return c ? c.getBoundingClientRect().width + 16 : 280;
    }
    function updateBtns() {
      var max = track.scrollWidth - track.clientWidth - 2;
      btns[0].disabled = track.scrollLeft <= 2;
      btns[1].disabled = track.scrollLeft >= max;
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        track.scrollBy({ left: Number(b.getAttribute("data-dir")) * step(), behavior: "smooth" });
      });
    });
    track.addEventListener("scroll", updateBtns, { passive: true });
    window.addEventListener("resize", updateBtns);
    updateBtns();
  })();

  /* ---------- classes gallery ---------- */
  var gal = document.querySelector("[data-gallery]");
  var moreBtn = document.querySelector("[data-loadmore]");
  var photos = get("classes.photos") || [];
  var shown = get("classes.initialCount") || 6;
  var ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4M11 8v6M8 11h6"/></svg>';
  photos.forEach(function (src, i) {
    var item = el("button", {
      class: "gallery__item" + (i >= shown ? " is-hidden" : ""),
      type: "button",
      "aria-label": "Xem ảnh lớp học " + (i + 1),
    }, [el("div", { class: "gallery__frame" }, [
      img(src, "Lớp học VAMOS"),
      el("span", { class: "gallery__zoom", html: ZOOM, "aria-hidden": "true" }),
    ])]);
    item.addEventListener("click", function () { openLightbox(i); });
    gal.appendChild(item);
  });

  /* ---------- lightbox ---------- */
  var lbIndex = 0;
  var lbList = photos;   // the images the lightbox steps through (class photos or feedback screenshots)
  var lbImg = el("img", { alt: "" });
  var lbCount = el("span", { class: "lightbox__count" });
  var lbPrev = el("button", { class: "slider-btn slider-btn--prev", type: "button", "aria-label": "Ảnh trước", text: "‹" });
  var lbNext = el("button", { class: "slider-btn slider-btn--next", type: "button", "aria-label": "Ảnh sau", text: "›" });
  var lbClose = el("button", { class: "lightbox__close", type: "button", "aria-label": "Đóng", text: "×" });
  var lb = el("div", { class: "lightbox", role: "dialog", "aria-modal": "true" }, [lbImg, lbCount, lbPrev, lbNext, lbClose]);
  document.body.appendChild(lb);

  function showLb(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    lbImg.src = lbList[lbIndex];
    lbCount.textContent = (lbIndex + 1) + " / " + lbList.length;
  }
  function openLightbox(i, list) {
    lbList = list || photos;
    showLb(i);
    lb.classList.add("is-open");
    document.body.classList.add("has-lightbox");
    lbClose.focus();
  }
  function closeLightbox() {
    lb.classList.remove("is-open");
    document.body.classList.remove("has-lightbox");
  }
  lbPrev.addEventListener("click", function () { showLb(lbIndex - 1); });
  lbNext.addEventListener("click", function () { showLb(lbIndex + 1); });
  lbClose.addEventListener("click", closeLightbox);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });
  var lbX = null;
  lb.addEventListener("touchstart", function (e) { lbX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (lbX === null) return;
    var dx = e.changedTouches[0].clientX - lbX;
    if (Math.abs(dx) > 40) showLb(lbIndex + (dx < 0 ? 1 : -1));
    lbX = null;
  });
  moreBtn.textContent = get("classes.loadMoreLabel") || "Load More";
  moreBtn.hidden = photos.length <= shown;
  moreBtn.addEventListener("click", function () {
    shown += get("classes.initialCount") || 6;
    gal.querySelectorAll(".gallery__item").forEach(function (n, i) {
      n.classList.toggle("is-hidden", i >= shown);
    });
    moreBtn.hidden = photos.length <= shown;
  });

  /* ---------- program (roadmap steps → units + grammar) ---------- */
  var levels = get("program.levels") || [];
  var showLevel = (function () {
    var box = document.querySelector("[data-program]");
    if (!levels.length) { box.closest("section").remove(); return function () {}; }
    var REPEAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></svg>';
    var freq = get("program.frequency") || "";
    var labels = get("program.statLabels") || {};
    var stages = get("program.stages") || [];
    var stageOf = function (lv) { return lv.code.slice(0, 2); };
    var colorOf = function (lv) {
      var st = stages.filter(function (s) { return s.name === stageOf(lv); })[0];
      return (st && st.color) || "var(--brick)";
    };
    var panel = el("div", { class: "program__panel", role: "tabpanel", id: "program-panel" });
    var current = -1;

    // roadmap: one rising step per stage (A1 → B2); the level buttons under each step are the tabs
    var tabs = [];       // tab button per level index
    var steps = [];
    var list = el("div", { class: "roadmap__steps", role: "tablist" });
    function levelButton(lv, i) {
      var b = el("button", { class: "step__lv", type: "button", role: "tab", "aria-controls": "program-panel" }, [
        el("span", { class: "step__dot", "aria-hidden": "true" }),
        el("strong", { text: lv.code }),
        lv.months ? el("span", { class: "step__months", text: lv.months }) : null,
      ]);
      b.addEventListener("click", function () {
        show(i);
        // on small screens the panel can be far below: bring it into view
        if (panel.getBoundingClientRect().top > window.innerHeight * 0.7) {
          panel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        show((i + d + levels.length) % levels.length);
        tabs[current].focus();
      });
      tabs[i] = b;
      return b;
    }
    if (stages.length) {
      stages.forEach(function (st, k) {
        var buttons = [];
        levels.forEach(function (lv, i) { if (stageOf(lv) === st.name) buttons.push(levelButton(lv, i)); });
        var step = el("div", { class: "step step--" + (k + 1), style: "--step:" + (st.color || "var(--brick)") }, [
          el("div", { class: "step__block" }, [
            el("span", { class: "step__name", text: st.name }),
            el("span", { class: "step__meta" }, [
              el("span", { class: "step__levels", text: st.levels || "" }),
              freq ? el("span", { class: "step__freq", text: freq }) : null,
            ]),
          ]),
          el("div", { class: "step__list" }, buttons),
        ]);
        step.dataset.stage = st.name;
        steps.push(step);
        list.appendChild(step);
      });
    } else {
      list.classList.add("roadmap__steps--plain");
      levels.forEach(function (lv, i) { list.appendChild(levelButton(lv, i)); });
    }
    var roadmap = el("div", { class: "roadmap" }, [
      get("program.roadmapTitle") ? el("h3", { class: "roadmap__title", text: get("program.roadmapTitle") }) : null,
      list,
    ]);

    function stat(icon, value, label) {
      return el("div", { class: "level-head__stat" }, [
        el("span", { class: "level-head__icon", html: icon, "aria-hidden": "true" }),
        el("div", null, [
          label ? el("div", { class: "level-head__label", text: label }) : null,
          el("div", { class: "level-head__value", text: value }),
        ]),
      ]);
    }

    function show(i) {
      if (i === current) return;
      current = i;
      var lv = levels[i];
      tabs.forEach(function (t, j) {
        t.classList.toggle("is-active", j === i);
        t.setAttribute("aria-selected", String(j === i));
        t.tabIndex = j === i ? 0 : -1;
      });
      steps.forEach(function (st) { st.classList.toggle("is-current", st.dataset.stage === stageOf(lv)); });
      panel.style.setProperty("--step", colorOf(lv));
      panel.innerHTML = "";

      // header card: level code + summary, with hours / months / frequency
      var stats = [
        lv.hours ? stat(CLOCK, lv.hours, labels.hours) : null,
        lv.months ? stat(CALENDAR, lv.months, labels.months) : null,
        freq ? stat(REPEAT, freq, labels.frequency) : null,
      ].filter(Boolean);
      panel.appendChild(el("div", { class: "level-head" }, [
        el("div", { class: "level-head__main" }, [
          get("program.levelLabel") ? el("span", { class: "level-head__eyebrow", text: get("program.levelLabel") }) : null,
          el("h3", { class: "level-head__code", text: lv.code }),
          lv.summary ? el("p", { class: "level-head__summary", text: lv.summary }) : null,
        ]),
        stats.length ? el("div", { class: "level-head__stats" }, stats) : null,
      ]));

      if (!(lv.units || []).length) {
        panel.appendChild(el("p", { class: "program__pending", text: get("program.pendingNote") || "Nội dung chi tiết đang cập nhật" }));
      } else {
        panel.appendChild(el("div", { class: "program__body" }, [
          el("ol", { class: "program__units" }, lv.units.map(function (u) {
            return el("li", { class: "unit" }, [
              el("span", { class: "unit__n", text: String(u.n), "aria-label": (get("program.unitLabel") || "Unidad") + " " + u.n }),
              el("div", null, [
                el("h3", { class: "unit__theme", text: u.theme }),
                el("p", { class: "unit__content", text: u.content }),
              ]),
            ]);
          })),
          (lv.grammar || []).length ? el("aside", { class: "program__grammar" }, [
            el("h3", { text: get("program.grammarTitle") || "Ngữ pháp" }),
            el("ul", null, lv.grammar.map(function (g) { return el("li", { text: g }); })),
          ]) : null,
        ]));
      }
      // restart the fade-in on every switch
      panel.classList.remove("is-switching"); void panel.offsetWidth; panel.classList.add("is-switching");
    }
    box.appendChild(roadmap);
    box.appendChild(panel);
    show(0);
    return function (code) {
      var i = levels.map(function (lv) { return lv.code; }).indexOf(code);
      if (i >= 0) show(i);
    };
  })();

  /* ---------- schedule ---------- */
  var sch = document.querySelector("[data-schedule]");
  var levelCodes = levels.map(function (lv) { return lv.code; });
  (get("schedule.courses") || []).forEach(function (c) {
    var rows = el("div", { class: "course__rows" });
    // "Khóa A1.1" links to the A1.1 tab of the program section
    var code = c.name.replace(/^Khóa\s+/, "");
    var more = null;
    if (levelCodes.indexOf(code) >= 0) {
      more = el("a", { class: "course__more", href: "#program", text: get("program.linkLabel") || "Xem chương trình" });
      more.addEventListener("click", function () { showLevel(code); });
    }
    var course = el("div", { class: "course reveal" }, [
      el("div", { class: "course__head" }, [
        el("div", { class: "course__title" }, [el("span", { class: "course__name", text: c.name }), more]),
        el("span", { class: "course__label", text: get("schedule.startLabel") || "Khai giảng" }),
      ]),
      rows,
    ]);
    (c.classes || []).forEach(function (k) {
      var days = el("span", { html: CALENDAR }); days.appendChild(document.createTextNode(k.days));
      var time = el("span", { html: CLOCK }); time.appendChild(document.createTextNode(k.time));
      rows.appendChild(el("div", { class: "course__row" }, [
        el("div", null, [
          el("div", { class: "course__code", text: k.code }),
          el("div", { class: "course__when" }, [days, time]),
        ]),
        el("span", { class: "course__date", text: k.start }),
      ]));
    });
    sch.appendChild(course);
  });

  /* ---------- feedback quote cards ---------- */
  (function () {
    var box = document.querySelector("[data-feedback]");
    var items = get("feedback.items") || [];
    // the screenshots, in card order, so the lightbox can step through them
    var proofs = items.map(function (f) { return f.image; }).filter(Boolean);
    items.forEach(function (f) {
      var name = f.name || "Học viên Vamos";
      var meta = f.class ? "Lớp " + f.class : "";
      var proof = null;
      if (f.image) {
        proof = el("button", { class: "quote__proof", type: "button", text: get("feedback.proofLabel") || "Xem tin nhắn gốc" });
        proof.addEventListener("click", function () { openLightbox(proofs.indexOf(f.image), proofs); });
      }
      box.appendChild(el("article", { class: "quote" }, [
        el("span", { class: "quote__mark", text: "“", "aria-hidden": "true" }),
        el("p", { class: "quote__text", text: f.quote }),
        el("div", { class: "quote__foot" }, [
          el("span", { class: "quote__av", text: name.charAt(0), "aria-hidden": "true" }),
          el("div", { class: "quote__who" }, [
            el("div", { class: "quote__name", text: name }),
            meta ? el("div", { class: "quote__meta", text: meta }) : null,
          ]),
          proof,
        ]),
      ]));
    });

    // carousel: arrows page through, one dot per page of visible cards
    var wrap = box.closest(".quotes-carousel");
    var btns = wrap.querySelectorAll(".quotes__nav .round-btn");
    var dotsBox = wrap.querySelector(".quotes__dots");
    var cards = box.children;
    function perPage() {
      var c = cards[0];
      return c ? Math.max(1, Math.round(box.clientWidth / (c.getBoundingClientRect().width + 20))) : 1;
    }
    function page() { return cards[0] ? Math.round(box.scrollLeft / (cards[0].getBoundingClientRect().width + 20) / perPage()) : 0; }
    function goTo(p) {
      var c = cards[Math.min(p * perPage(), cards.length - 1)];
      if (c) box.scrollTo({ left: c.offsetLeft - box.offsetLeft });
    }
    function buildDots() {
      var n = Math.ceil(cards.length / perPage());
      dotsBox.innerHTML = "";
      for (var p = 0; p < n; p++) {
        (function (p) {
          var d = el("button", { type: "button", tabindex: "-1" });
          d.addEventListener("click", function () { goTo(p); });
          dotsBox.appendChild(d);
        })(p);
      }
      dotsBox.hidden = n < 2;
      update();
    }
    function update() {
      var max = box.scrollWidth - box.clientWidth - 2;
      btns[0].disabled = box.scrollLeft <= 2;
      btns[1].disabled = box.scrollLeft >= max;
      var cur = box.scrollLeft >= max ? dotsBox.children.length - 1 : page();
      [].forEach.call(dotsBox.children, function (d, i) { d.classList.toggle("is-active", i === cur); });
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () { goTo(page() + Number(b.getAttribute("data-dir"))); });
    });
    box.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", buildDots);
    buildDots();
  })();

  /* ---------- workshop marquee ---------- */
  (function () {
    var track = document.querySelector("[data-workshop] .workshop__track");
    var list = get("workshop.images") || [];
    // duplicated once so the loop is seamless
    list.concat(list).forEach(function (src) {
      track.appendChild(el("div", { class: "workshop__item" }, [img(src, get("workshop.caption"))]));
    });
  })();

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- count-up numbers ---------- */
  (function () {
    var nums = document.querySelectorAll(".stat__num");
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    function run(node) {
      var original = node.textContent;
      var m = original.match(/\d[\d.,]*/);
      if (!m) return;
      var target = parseInt(m[0].replace(/[.,]/g, ""), 10);
      var useSep = /[.,]/.test(m[0]);
      var t0 = null, dur = 1600;
      function frame(t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / dur, 1);
        var v = Math.round(target * (1 - Math.pow(1 - p, 3)));
        node.textContent = original.replace(m[0], useSep ? v.toLocaleString("vi-VN") : String(v));
        if (p < 1) requestAnimationFrame(frame); else node.textContent = original;
      }
      requestAnimationFrame(frame);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  })();

  /* ---------- parallax on the hero ---------- */
  (function () {
    if (reduceMotion) return;
    var hero = document.querySelector(".hero");
    var marks = hero.querySelectorAll(".hero__mark");
    var cols = hero.querySelector(".hero__cols");
    var text = hero.querySelector(".hero__text");
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY;
      if (y > hero.offsetHeight) return;
      marks.forEach(function (m) { m.style.setProperty("--py", (y * 0.3) + "px"); });
      if (cols) cols.style.setProperty("--py", (y * -0.08) + "px");
      text.style.transform = "translateY(" + (y * 0.12) + "px)";
      text.style.opacity = String(Math.max(1 - y / (hero.offsetHeight * 0.9), 0.2));
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* ---------- timeline line that fills as you scroll ---------- */
  (function () {
    var items = tl.querySelectorAll(".tl-item");
    if (!items.length) return;
    if (reduceMotion) {
      tlFill.style.transform = "none";
      items.forEach(function (n) { n.classList.add("is-active"); });
      return;
    }
    var ticking = false;
    function update() {
      ticking = false;
      var r = tl.getBoundingClientRect();
      var p = Math.min(Math.max((window.innerHeight * 0.6 - r.top) / r.height, 0), 1);
      tlFill.style.transform = "scaleY(" + p + ")";
      var reached = p * r.height;
      items.forEach(function (n) {
        var dot = n.querySelector(".tl-dot");
        n.classList.toggle("is-active", n.offsetTop + dot.offsetTop + 9 <= reached);
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  })();

  /* ---------- reveal on scroll ---------- */
  document.querySelectorAll(".section__title").forEach(function (n) { n.classList.add("reveal"); });
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (n) { io.observe(n); });
  } else {
    items.forEach(function (n) { n.classList.add("is-visible"); });
  }
})();
