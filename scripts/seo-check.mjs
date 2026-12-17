// Usage: node scripts/seo-check.mjs [baseUrl]  — crawls sitemap.xml and checks on-page SEO basics.
const base = process.argv[2] ?? "http://localhost:3200";
const xml = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(/^https?:\/\/[^/]+/, base) || base);
const seen = new Map();
const internal = new Set();
let problems = 0;
const bad = (u, msg) => { problems++; console.log(`✗ ${u.replace(base, "") || "/"}: ${msg}`); };
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
for (const u of urls) {
  const res = await fetch(u, { redirect: "manual" });
  if (res.status !== 200) { bad(u, `status ${res.status}`); continue; }
  const html = await res.text();
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (!title) bad(u, "no title"); else if (title.length > 60) bad(u, `title ${title.length} > 60: ${title}`);
  if (!desc) bad(u, "no description"); else if (desc.length > 155) bad(u, `description ${desc.length} > 155`);
  if (h1 !== 1) bad(u, `${h1} h1`);
  if (/\[TBC/.test(title + desc)) bad(u, "[TBC] in meta");
  if (!/<link rel="canonical"/.test(html)) bad(u, "no canonical");
  if ((html.match(/hrefLang="(ru|uz|x-default)"/g) ?? []).length < 3) bad(u, "hreflang incomplete");
  if (!/property="og:image"/.test(html)) bad(u, "no og:image");
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { bad(u, "invalid JSON-LD"); }
  }
  for (const m of html.matchAll(/<a[^>]+href="(\/[^"#?]*)"/g)) internal.add(m[1]);
  if (seen.has(title)) bad(u, `duplicate title with ${seen.get(title)}`);
  seen.set(title, u.replace(base, "") || "/");
}
// every internal link must resolve (catches links to unpublished drafts in production)
for (const path of internal) {
  const res = await fetch(base + path, { redirect: "manual" });
  if (res.status !== 200) bad(path, `internal link → ${res.status}`);
}
console.log(`${internal.size} internal links checked`);
console.log(`${urls.length} URLs checked, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
