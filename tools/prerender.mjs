// Builds the page content into index.html, so search engines read it without running JavaScript.
//
//   npm install      (once)
//   npm run build    (after every change to content.js, main.js or style.css)
//
// It runs content.js + assets/main.js on index.html in a simulated browser (jsdom), keeps the
// result, and stamps a new ?v= on the CSS/JS links so visitors' browsers fetch the new files.
// In the real browser main.js empties these parts and builds them again, so nothing doubles.
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { JSDOM } from "jsdom";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8");

const html = read("index.html");
const dom = new JSDOM(html, { pretendToBeVisual: true, runScripts: "outside-only", url: "https://holavamos.vn/" });
const { window } = dom;
const { document } = window;

// content.js has a syntax error → stop instead of writing a broken page
window.eval(read("content.js"));
if (!window.SITE) throw new Error("content.js did not define window.SITE");
window.eval(read("assets/main.js"));

// undo what only makes sense in a live browser (scroll effects, reveal state, the lightbox)
document.querySelectorAll(".lightbox").forEach((n) => n.remove());
document.querySelectorAll(".is-visible").forEach((n) => n.classList.remove("is-visible"));
document.querySelectorAll(".section__title.reveal").forEach((n) => n.classList.remove("reveal"));
document.querySelectorAll("[data-nav] a").forEach((n) => {
  n.classList.remove("is-active");
  n.removeAttribute("aria-current");
});
document.querySelectorAll(".tl-item.is-active").forEach((n) => n.classList.remove("is-active"));
document.querySelectorAll(".hero__text, .hero__mark, .hero__cols, .timeline__fill").forEach((n) => n.removeAttribute("style"));
document.querySelectorAll('[class=""]').forEach((n) => n.removeAttribute("class"));

// cache-busting version: changes only when the CSS/JS/content change
const hash = createHash("sha1")
  .update(read("assets/style.css")).update(read("content.js")).update(read("assets/main.js"))
  .digest("hex").slice(0, 8);
let out = dom.serialize().replace(/(assets\/style\.css|content\.js|assets\/main\.js)\?v=[\w]+/g, `$1?v=${hash}`);

writeFileSync(join(root, "index.html"), out);
const words = document.body.textContent.replace(/\s+/g, " ").trim().split(" ").length;
console.log(`index.html built: ${words} words of content, assets v=${hash}`);
