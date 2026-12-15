// Builds the "Tự học" pages from tu-hoc.js:
//   /tu-hoc/                 list of all lessons
//   /tu-hoc/<slug>/          one page per lesson
// and rewrites sitemap.xml with every page. Run through `npm run build`.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const ORIGIN = "https://holavamos.vn";

const box = { window: {} };
vm.runInNewContext(read("content.js"), box);
vm.runInNewContext(read("tu-hoc.js"), box);
const SITE = box.window.SITE;
const { hub, lessons } = box.window.TU_HOC;

// every slug must be unique and URL-safe
const seen = new Set();
for (const l of lessons) {
  if (!/^[a-z0-9-]+$/.test(l.slug)) throw new Error(`slug "${l.slug}": chỉ dùng chữ thường không dấu, số và dấu -`);
  if (seen.has(l.slug)) throw new Error(`slug "${l.slug}" bị trùng`);
  seen.add(l.slug);
  if (!existsSync(join(root, l.image))) throw new Error(`thiếu ảnh ${l.image}`);
}

const v = createHash("sha1").update(read("assets/style.css")).update(read("assets/tu-hoc.css")).digest("hex").slice(0, 8);

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");          // **bold** → <b>
const plain = (s) => String(s).replace(/\*\*/g, "");
const hubUrl = `/${hub.slug}/`;
const lessonUrl = (l) => `/${hub.slug}/${l.slug}/`;
const ld = (obj) => `<script type="application/ld+json">\n${JSON.stringify(obj, null, 2).replace(/</g, "\\u003c")}\n</script>`;
const zalo = (SITE.socials.find((s) => s.type === "zalo") || {}).url || SITE.navCta.url;

function head({ title, description, path, image, jsonld }) {
  const url = ORIGIN + path;
  const img = ORIGIN + "/" + (image || "images/og-image.jpg");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${url}">
  <link rel="icon" type="image/png" href="/images/favicon.png">
  <link rel="apple-touch-icon" href="/images/favicon.png">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="vi_VN">
  <meta property="og:site_name" content="VAMOS">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${img}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&amp;family=Kanit:wght@600;700&amp;family=Geologica:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/style.css?v=${v}">
  <link rel="stylesheet" href="/assets/tu-hoc.css?v=${v}">
  ${jsonld.map(ld).join("\n  ")}
</head>
<body class="page-tuhoc">
`;
}

function nav() {
  const links = SITE.nav.map((n) => {
    const href = n.url || "/#" + n.target;
    const cur = href === hubUrl ? ' class="is-active" aria-current="page"' : "";
    return `<a href="${href}"${cur}>${esc(n.label)}</a>`;
  }).join("");
  return `  <header class="nav" id="nav">
    <div class="nav__bar">
      <a href="/" class="nav__logo"><span class="logo"><img src="/${SITE.logoImage}" alt="VAMOS"></span></a>
      <nav class="nav__links">${links}</nav>
      <div class="nav__right">
        <a class="nav__cta" href="${SITE.navCta.url}" target="_blank" rel="noopener">${esc(SITE.navCta.label)}</a>
        <button class="nav__toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
      </div>
    </div>
    <nav class="nav__menu">${links}</nav>
  </header>
`;
}

function footer() {
  // social icons: reuse the ones main.js already built into index.html
  const socials = (read("index.html").match(/<div class="socials" data-socials="">(.*?)<\/div>/s) || [, ""])[1]
    .replace(/src="images\//g, 'src="/images/');
  return `  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__logo"><a href="/" class="logo"><img src="/${SITE.logoImageFooter}" alt="VAMOS"></a></div>
      <div class="footer__contact">
        <p class="footer__title">${esc(SITE.footer.contactTitle)}</p>
        <p class="footer__text">${esc(SITE.footer.contactText)}</p>
        <div class="socials">${socials}</div>
      </div>
      <div class="footer__bottom">
        <p>${esc(SITE.footer.copyright)}</p>
      </div>
    </div>
  </footer>
  <script>
    (function () {
      var nav = document.getElementById("nav"), t = nav.querySelector(".nav__toggle");
      t.addEventListener("click", function () {
        var open = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", open);
        t.setAttribute("aria-expanded", String(open));
      });
    })();
  </script>
</body>
</html>
`;
}

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([name, href]) =>
  href ? `<li><a href="${href}">${esc(name)}</a></li>` : `<li aria-current="page">${esc(name)}</li>`).join("")}</ol></nav>`;
const crumbsLd = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: ORIGIN + href })),
});

const card = (l) => `<a class="lcard" href="${lessonUrl(l)}">
          <span class="lcard__img"><img src="/${l.image}" alt="${esc(l.imageAlt)}" loading="lazy" width="1080" height="1080"></span>
          <span class="lcard__body">
            <span class="lcard__level">Trình độ ${esc(l.level)}</span>
            <span class="lcard__title">${esc(l.title)}</span>
            <span class="lcard__text">${esc(plain(l.answer))}</span>
          </span>
        </a>`;

const cta = (level) => `<aside class="tcta">
        <p class="tcta__title">Học bài bản cùng giáo viên VAMOS</p>
        <p class="tcta__text">Những điểm ngữ pháp như thế này được dạy kỹ, kèm luyện nói, trong các lớp ${esc(level)} online nhóm nhỏ của VAMOS.</p>
        <div class="tcta__btns">
          <a class="btn btn--primary" href="${zalo}" target="_blank" rel="noopener">Đăng ký học<span aria-hidden="true">→</span></a>
          <a class="btn btn--ghost" href="/#schedule">Xem lịch khai giảng</a>
        </div>
      </aside>`;

/* ---------- one lesson ---------- */
function lessonPage(l, i) {
  const path = lessonUrl(l);
  const trail = [["Trang chủ", "/"], ["Tự học", hubUrl], [l.title, path]];
  const names = l.words.map((w) => w.word);
  const related = [1, 2, 3].map((k) => lessons[(i + k) % lessons.length]).filter((x) => x !== l);

  const table = `<div class="ttable-wrap"><table class="ttable">
          <thead><tr><th scope="col"></th>${names.map((n) => `<th scope="col">${esc(n)}</th>`).join("")}</tr></thead>
          <tbody>
            <tr><th scope="row">Nghĩa</th>${l.words.map((w) => `<td>${md(w.meaning)}</td>`).join("")}</tr>
            <tr><th scope="row">Dùng khi</th>${l.words.map((w) => `<td>${md(w.short)}</td>`).join("")}</tr>
            <tr><th scope="row">Ví dụ</th>${l.words.map((w) => `<td><span lang="es">${md(w.examples[0][0])}</span><br><i>${md(w.examples[0][1])}</i></td>`).join("")}</tr>
          </tbody>
        </table></div>`;

  const wordSections = l.words.map((w) => `<section class="tword">
        <h2>Khi nào dùng ${esc(w.word)}?</h2>
        <ul class="tuses">${w.uses.map((u) => `<li>${md(u)}</li>`).join("")}</ul>
        <ul class="tex">${w.examples.map(([es, vi]) => `<li><span class="tex__es" lang="es">${md(es)}</span><span class="tex__vi">${md(vi)}</span></li>`).join("")}</ul>
      </section>`).join("\n      ");

  const body = `${nav()}
  <main class="tpage">
    <article class="container tarticle">
      ${crumbs(trail.map(([n, h], k) => [n, k < trail.length - 1 ? h : null]))}
      <header class="thead">
        <p class="thead__eyebrow">Vamos 1 phút · Trình độ ${esc(l.level)}</p>
        <h1>${esc(l.title)}</h1>
      </header>

      <div class="ttop">
        <figure class="tfig"><img src="/${l.image}" alt="${esc(l.imageAlt)}" width="1080" height="1080"></figure>
        <div class="tanswer">
          <p class="tanswer__label">Trả lời nhanh</p>
          <p>${md(l.answer)}</p>
          ${table}
        </div>
      </div>

      ${wordSections}

      ${l.notes && l.notes.length ? `<section class="tnotes">
        <h2>Lưu ý thêm</h2>
        <ul>${l.notes.map((n) => `<li>${md(n)}</li>`).join("")}</ul>
      </section>` : ""}

      <section class="tmistakes">
        <h2>Lỗi người Việt hay gặp</h2>
        <ul>${l.mistakes.map(([bad, good, why]) => `<li>
          <span class="tm__bad" lang="es"><span aria-hidden="true">✗</span> ${md(bad)}</span>
          <span class="tm__good" lang="es"><span aria-hidden="true">✓</span> ${md(good)}</span>
          <span class="tm__why">${md(why)}</span>
        </li>`).join("")}</ul>
      </section>

      <section class="tquiz">
        <h2>Bài tập nhỏ</h2>
        <p>Điền ${names.length > 2 ? "giới từ" : "động từ"} đúng vào chỗ trống, rồi bấm để xem đáp án.</p>
        <ol>${l.quiz.map(([q, a, why]) => `<li>
          <span class="tq__q" lang="es">${md(q)}</span>
          <details><summary>Xem đáp án</summary><p><b lang="es">${esc(a)}</b>${why ? ` · ${md(why)}` : ""}</p></details>
        </li>`).join("")}</ol>
      </section>

      ${cta(l.level)}

      <section class="trelated">
        <h2>Bài khác trong loạt Vamos 1 phút</h2>
        <div class="lgrid">
        ${related.map(card).join("\n        ")}
        </div>
        <p class="trelated__all"><a href="${hubUrl}">Xem tất cả bài tự học →</a></p>
      </section>
    </article>
  </main>
${footer()}`;

  return head({
    title: l.seoTitle, description: l.description, path, image: l.image,
    jsonld: [{
      "@context": "https://schema.org",
      "@type": "Article",
      headline: l.title,
      description: l.description,
      image: ORIGIN + "/" + l.image,
      inLanguage: "vi",
      datePublished: l.published || l.updated,
      dateModified: l.updated,
      mainEntityOfPage: ORIGIN + path,
      author: { "@type": "Organization", name: "VAMOS", url: ORIGIN + "/" },
      publisher: { "@type": "Organization", name: "VAMOS", logo: { "@type": "ImageObject", url: ORIGIN + "/images/favicon.png" } },
    }, crumbsLd(trail)],
  }) + body;
}

/* ---------- list page ---------- */
function hubPage() {
  const trail = [["Trang chủ", "/"], ["Tự học", hubUrl]];
  const body = `${nav()}
  <main class="tpage">
    <div class="container tarticle">
      ${crumbs([["Trang chủ", "/"], ["Tự học", null]])}
      <header class="thead">
        <p class="thead__eyebrow">Tự học tiếng Tây Ban Nha</p>
        <h1>${esc(hub.title)}</h1>
        <p class="thead__lead">${md(hub.intro)}</p>
      </header>
      <div class="lgrid">
        ${lessons.map(card).join("\n        ")}
      </div>
      ${cta("A1 - B2")}
    </div>
  </main>
${footer()}`;
  return head({
    title: hub.seoTitle, description: hub.description, path: hubUrl,
    jsonld: [{
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: hub.title,
      description: hub.description,
      url: ORIGIN + hubUrl,
      inLanguage: "vi",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: lessons.map((l, i) => ({ "@type": "ListItem", position: i + 1, url: ORIGIN + lessonUrl(l), name: l.title })),
      },
    }, crumbsLd(trail)],
  }) + body;
}

/* ---------- write ---------- */
const hubDir = join(root, hub.slug);
// remove pages of lessons that no longer exist in tu-hoc.js
if (existsSync(hubDir)) {
  for (const d of readdirSync(hubDir, { withFileTypes: true })) {
    if (d.isDirectory() && !seen.has(d.name)) rmSync(join(hubDir, d.name), { recursive: true });
  }
}
mkdirSync(hubDir, { recursive: true });
writeFileSync(join(hubDir, "index.html"), hubPage());
lessons.forEach((l, i) => {
  mkdirSync(join(hubDir, l.slug), { recursive: true });
  writeFileSync(join(hubDir, l.slug, "index.html"), lessonPage(l, i));
});

// sitemap: keep the home page's lastmod, list every Tự học page
const oldMap = read("sitemap.xml");
const homeLastmod = (oldMap.match(/<loc>https:\/\/holavamos\.vn\/<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/) || [])[1] || hub.updated;
const entries = [
  [ORIGIN + "/", homeLastmod],
  [ORIGIN + hubUrl, hub.updated],
  ...lessons.map((l) => [ORIGIN + lessonUrl(l), l.updated]),
];
writeFileSync(join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(([loc, mod]) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${mod}</lastmod>\n  </url>`).join("\n")}
</urlset>
`);

console.log(`tự học: ${lessons.length} bài + trang tổng hợp, sitemap ${entries.length} trang, css v=${v}`);
