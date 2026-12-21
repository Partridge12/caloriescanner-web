import fs from "node:fs";
import path from "node:path";
import { SAMPLE_PRODUCTS } from "../src/samples.js";
import { SITE, PAGES } from "../src/pages.js";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const indexNowKey = fs.readFileSync(path.join(ROOT, "src/indexnow-key.txt"), "utf8").trim();
const clientBody = fs.readFileSync(path.join(ROOT, "src/client.js"), "utf8");
const stylesCss = fs.readFileSync(path.join(ROOT, "src/styles.css"), "utf8");
const faviconSvg = fs.readFileSync(path.join(ROOT, "src/favicon.svg"), "utf8");
const INLINE_LOGO = '<svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#DBEAFE"/><path d="M10 20V12a2 2 0 0 1 2-2h8M44 10h8a2 2 0 0 1 2 2v8M54 44v8a2 2 0 0 1-2 2h-8M20 54h-8a2 2 0 0 1-2-2v-8" fill="none" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/><rect x="18" y="20" width="4" height="24" fill="#0F172A"/><rect x="25" y="20" width="2.5" height="24" fill="#0F172A"/><rect x="30" y="20" width="5" height="24" fill="#0F172A"/><rect x="38" y="20" width="3" height="24" fill="#0F172A"/><rect x="43" y="20" width="3.5" height="24" fill="#0F172A"/><line x1="12" y1="32" x2="52" y2="32" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/></svg>';

function renderWidget(type) {
  if (type === "scanner") {
    return [
      '<section class="panel" aria-label="Barcode and packaged food calorie scanner"><div class="scanner-grid"><div>',
      '<label class="lbl" for="scan-query">Enter UPC/EAN barcode or packaged food name</label>',
      '<div class="search-row"><input type="text" id="scan-query" placeholder="e.g., 0016000275287 or Chobani Greek Yogurt" value="0016000275287"><button type="button" id="scan-btn" class="btn-blue">Scan / Lookup</button></div>',
      '<div class="status-bar" id="scan-status">Ready. Click any sample barcode or enter your own UPC/EAN.</div>',
      '<div class="chips">',
      '<button type="button" class="btn-outline" data-sample-code="0016000275287">Cheerios (0016000275287)</button>',
      '<button type="button" class="btn-outline" data-sample-code="0818290012357">Chobani Greek Yogurt</button>',
      '<button type="button" class="btn-outline" data-sample-code="0888849000021">Quest Protein Bar</button>',
      '<button type="button" class="btn-outline" data-sample-code="5000159461122">Snickers Bar</button>',
      '<button type="button" class="btn-outline" data-sample-code="0041570054161">Almond Breeze</button>',
      '<button type="button" class="btn-outline" data-sample-code="0037600110754">Skippy Peanut Butter</button>',
      '</div><ul id="scan-hits" class="search-hits"></ul>',
      '<div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--border)">',
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px"><strong>Today\'s Scan Log (Local)</strong><button type="button" id="clear-scan-log" class="btn-outline">Clear</button></div>',
      '<div class="mono" style="font-size:0.88rem;font-weight:700;color:var(--blue-dark);margin-bottom:8px" id="scan-log-totals">0 kcal</div>',
      '<ul id="scan-log-list" class="search-hits"></ul></div></div>',
      '<div><div style="margin-bottom:10px"><strong id="fda-prod-name" style="font-family:\'Space Grotesk\',sans-serif;font-size:1.1rem;display:block">Product</strong><span id="fda-prod-meta" class="mono" style="font-size:0.78rem;color:var(--muted)"></span></div>',
      '<div class="mult-row"><button type="button" class="btn-outline" data-mult="0.5">0.5x</button><button type="button" class="btn-outline" data-mult="1">1x</button><button type="button" class="btn-outline" data-mult="1.5">1.5x</button><button type="button" class="btn-outline" data-mult="2">2x</button><label style="font-size:0.8rem;font-weight:700;margin-left:6px">Grams:</label><input type="number" id="custom-grams" value="39" min="1" max="5000" style="width:82px;padding:6px 8px"></div>',
      '<div class="fda-label"><div class="fda-title">Nutrition Facts</div><div class="fda-serv"><span>Serving size</span><span id="fda-serv">39g</span></div><div class="fda-cal-row"><div><div style="font-size:0.78rem;font-weight:700">Amount per portion</div><div style="font-size:1.25rem;font-weight:900">Calories</div></div><div class="fda-cal-num" id="fda-cal">140</div></div><div class="fda-dv-hdr">% Daily Value*</div><div class="fda-row"><span><strong>Total Fat</strong> <span id="fda-fat">0g</span></span><strong id="fda-fat-dv">0%</strong></div><div class="fda-row indent"><span>Saturated Fat <span id="fda-sat">0g</span></span><strong id="fda-sat-dv">0%</strong></div><div class="fda-row"><span><strong>Sodium</strong> <span id="fda-sod">0mg</span></span><strong id="fda-sod-dv">0%</strong></div><div class="fda-row"><span><strong>Total Carbohydrate</strong> <span id="fda-carb">0g</span></span><strong id="fda-carb-dv">0%</strong></div><div class="fda-row indent"><span>Dietary Fiber <span id="fda-fib">0g</span></span><strong id="fda-fib-dv">0%</strong></div><div class="fda-row indent"><span>Total Sugars <span id="fda-sug">0g</span></span><span></span></div><div class="fda-row thick"><span><strong>Protein</strong> <span id="fda-prot">0g</span></span><span></span></div><div class="fda-foot">* % Daily Value based on a 2,000 calorie diet. Values scaled from per-100g Open Food Facts data.</div></div>',
      '<div style="margin-top:12px"><button type="button" id="save-scan-btn" class="btn-lime">+ Add to Today\'s Scan Log</button></div></div></div></section>'
    ].join("");
  }
  if (type === "label-calc") {
    return [
      '<section class="panel" id="label-calc"><div class="calc-grid">',
      '<div><label class="lbl" for="lc-base">Label Ref Weight (g)</label><input type="number" id="lc-base" value="100" min="1"></div>',
      '<div><label class="lbl" for="lc-eaten">Portion Eaten (g)</label><input type="number" id="lc-eaten" value="65" min="1"></div>',
      '<div><label class="lbl" for="lc-cal">Label Calories</label><input type="number" id="lc-cal" value="380" min="0"></div>',
      '<div><label class="lbl" for="lc-p">Label Protein (g)</label><input type="number" id="lc-p" value="14" min="0" step="0.1"></div>',
      '<div><label class="lbl" for="lc-c">Label Carbs (g)</label><input type="number" id="lc-c" value="62" min="0" step="0.1"></div>',
      '<div><label class="lbl" for="lc-f">Label Fat (g)</label><input type="number" id="lc-f" value="8" min="0" step="0.1"></div>',
      '</div><div class="stat-grid">',
      '<div class="stat-card"><div class="v" id="lc-out-cal">0 kcal</div><div class="k">Calories</div></div>',
      '<div class="stat-card"><div class="v" id="lc-out-p">0g</div><div class="k">Protein</div></div>',
      '<div class="stat-card"><div class="v" id="lc-out-c">0g</div><div class="k">Carbs</div></div>',
      '<div class="stat-card"><div class="v" id="lc-out-f">0g</div><div class="k">Fat</div></div>',
      '</div></section>'
    ].join("");
  }
  if (type === "serving-conv") {
    return [
      '<section class="panel" id="serving-conv"><div class="calc-grid">',
      '<div><label class="lbl" for="sc-val">Amount</label><input type="number" id="sc-val" value="100" min="0" step="0.5"></div>',
      '<div><label class="lbl" for="sc-unit">Unit</label><select id="sc-unit"><option value="g">Grams (g)</option><option value="oz">Ounces (oz)</option><option value="lb">Pounds (lb)</option><option value="cup">Cups (water-eq)</option><option value="tbsp">Tablespoons (tbsp)</option><option value="tsp">Teaspoons (tsp)</option></select></div>',
      '</div><div class="stat-grid">',
      '<div class="stat-card"><div class="v" id="sc-g">100 g</div><div class="k">Grams</div></div>',
      '<div class="stat-card"><div class="v" id="sc-oz">3.53 oz</div><div class="k">Ounces</div></div>',
      '<div class="stat-card"><div class="v" id="sc-tbsp">6.7 tbsp</div><div class="k">Tablespoons</div></div>',
      '<div class="stat-card"><div class="v" id="sc-cup">0.42 cups</div><div class="k">Cups (std)</div></div>',
      '</div></section>'
    ].join("");
  }
  return "";
}

function renderPage(p) {
  const canonical = p.slug ? "https://" + SITE.domain + "/" + p.slug : "https://" + SITE.domain + "/";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": p.slug === "" ? "WebApplication" : "Article",
    name: p.title,
    headline: p.h1,
    description: p.meta,
    url: canonical,
    applicationCategory: p.slug === "" ? "HealthApplication" : undefined,
    operatingSystem: p.slug === "" ? "Any" : undefined,
    publisher: { "@type": "Organization", name: SITE.brand, url: "https://" + SITE.domain + "/" }
  };
  const faqLd = p.faq ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: p.faq.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  } : null;

  return [
    "<!doctype html>",
    '<html lang="en"><head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">',
    "<title>" + p.title + "</title>",
    '<meta name="description" content="' + p.meta.replace(/"/g, "&quot;") + '">',
    '<link rel="canonical" href="' + canonical + '">',
    '<link rel="icon" href="/favicon.ico" sizes="48x48">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="icon" href="/favicon-48x48.png" type="image/png" sizes="48x48">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180">',
    '<meta property="og:type" content="website"><meta property="og:title" content="' + p.title.replace(/"/g, "&quot;") + '"><meta property="og:description" content="' + p.meta.replace(/"/g, "&quot;") + '"><meta property="og:url" content="' + canonical + '">',
    '<meta name="twitter:card" content="summary"><meta name="twitter:title" content="' + p.title.replace(/"/g, "&quot;") + '"><meta name="twitter:description" content="' + p.meta.replace(/"/g, "&quot;") + '">',
    '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet">',
    '<link rel="stylesheet" href="/styles.css">',
    '<script type="application/ld+json">' + JSON.stringify(jsonLd) + "</script>",
    faqLd ? '<script type="application/ld+json">' + JSON.stringify(faqLd) + "</script>" : "",
    "</head><body>",
    '<header class="site-header"><div class="wrap nav-row"><a class="brand" href="/">' + INLINE_LOGO + '<span>Calorie Scanner</span></a><nav class="top-nav" aria-label="Primary"><a href="/barcode-lookup">Barcode Lookup</a><a href="/nutrition-label-calculator">Label Calc</a><a href="/serving-size-converter">Converter</a><a href="/best/barcode-calorie-scanners">Best Scanners</a><a href="/guides/how-to-read-nutrition-labels">Guides</a></nav></div></header>',
    '<div class="hero"><div class="wrap"><div class="badge">' + p.eyebrow + "</div><h1>" + p.h1 + '</h1><p class="lead">' + p.lead + "</p></div></div>",
    '<main class="wrap">',
    p.widget ? renderWidget(p.widget) : "",
    p.sections.map(s => '<section class="content-box"><h2>' + s.h2 + "</h2>" + s.body + "</section>").join(""),
    p.faq ? '<section class="content-box"><h2>Frequently Asked Questions</h2>' + p.faq.map(f => '<div style="border-top:1px solid var(--border);padding:12px 0"><h3 style="margin:0 0 6px">' + f.q + "</h3><p style=\"margin:0\">" + f.a + "</p></div>").join("") + "</section>" : "",
    "</main>",
    '<footer class="site-footer"><div class="wrap footer-grid"><div><h4>Calorie Scanner</h4><p style="margin:0">Free barcode &amp; nutrition label lookup powered by Open Food Facts. Zero accounts, 100% browser-local scan history.</p></div><div><h4>Scanner Tools</h4><ul><li><a href="/">Calorie Scanner</a></li><li><a href="/barcode-lookup">Barcode Lookup</a></li><li><a href="/nutrition-label-calculator">Label Calculator</a></li><li><a href="/serving-size-converter">Serving Converter</a></li></ul></div><div><h4>Reviews (2027)</h4><ul><li><a href="/best/barcode-calorie-scanners">Best Barcode Scanners</a></li><li><a href="/best/free-food-scanner-apps">Best Free Scanners</a></li><li><a href="/tools/yuka">Yuka Review</a></li><li><a href="/tools/cronometer">Cronometer Review</a></li><li><a href="/tools/fooducate">Fooducate Review</a></li></ul></div><div><h4>Label Guides</h4><ul><li><a href="/guides/how-to-read-nutrition-labels">Read Nutrition Labels</a></li><li><a href="/guides/net-carbs-vs-total-carbs">Net vs Total Carbs</a></li><li><a href="/guides/hidden-calories-in-packaged-foods">Hidden Calories</a></li><li><a href="/about">About</a> &middot; <a href="/privacy">Privacy</a></li></ul></div></div></footer>',
    '<script src="/app.js" defer></script></body></html>'
  ].join("\n");
}

fs.writeFileSync(path.join(DIST, "styles.css"), stylesCss);
fs.writeFileSync(path.join(DIST, "app.js"), "const SAMPLE_PRODUCTS = " + JSON.stringify(SAMPLE_PRODUCTS) + ";\n" + clientBody);
fs.writeFileSync(path.join(DIST, "favicon.svg"), faviconSvg);
fs.writeFileSync(path.join(DIST, indexNowKey + ".txt"), indexNowKey);

for (const p of PAGES) {
  const html = renderPage(p);
  const outPath = p.slug === "" ? path.join(DIST, "index.html") : path.join(DIST, p.slug + ".html");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
}

fs.writeFileSync(path.join(DIST, "404.html"), renderPage({
  slug: "404",
  title: "Page Not Found | Calorie Scanner",
  meta: "The page you requested could not be found on caloriescanner.app.",
  h1: "Page Not Found",
  eyebrow: "404",
  lead: "That URL does not exist. Return to the barcode calorie scanner below.",
  sections: [{ h2: "Quick Links", body: '<p><a href="/">Open Calorie Scanner</a> &middot; <a href="/barcode-lookup">Barcode Lookup</a> &middot; <a href="/nutrition-label-calculator">Label Calculator</a></p>' }]
}));

fs.writeFileSync(path.join(DIST, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: https://" + SITE.domain + "/sitemap.xml\n");
const today = "2026-12-21";
const urls = PAGES.map(p => "  <url><loc>https://" + SITE.domain + (p.slug ? "/" + p.slug : "/") + "</loc><lastmod>" + today + "</lastmod></url>").join("\n");
fs.writeFileSync(path.join(DIST, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + "\n</urlset>\n");
console.log("Built " + PAGES.length + " pages for " + SITE.domain);
