
function initScanner() {
  const queryEl = document.getElementById("scan-query");
  if (!queryEl) return;
  const searchBtn = document.getElementById("scan-btn");
  const statusEl = document.getElementById("scan-status");
  const hitsEl = document.getElementById("scan-hits");
  const customGEl = document.getElementById("custom-grams");
  const saveLogBtn = document.getElementById("save-scan-btn");
  const logEl = document.getElementById("scan-log-list");
  const clearLogBtn = document.getElementById("clear-scan-log");
  const logTotalsEl = document.getElementById("scan-log-totals");

  let activeProduct = SAMPLE_PRODUCTS[0];
  let activeGrams = activeProduct.servingG;
  const LOG_KEY = "calscan_log_v1";

  function loadLog() { try { return JSON.parse(localStorage.getItem(LOG_KEY) || "[]"); } catch { return []; } }
  function saveLog(a) { try { localStorage.setItem(LOG_KEY, JSON.stringify(a)); } catch {} }

  function renderFDA(prod, grams) {
    activeProduct = prod;
    activeGrams = grams;
    customGEl.value = String(Math.round(grams));
    const m = grams / 100;
    const p = prod.per100;
    const cal = Math.round(p.cal * m);
    const fat = Math.round(p.fat * m * 10) / 10;
    const sat = Math.round(p.satFat * m * 10) / 10;
    const carbs = Math.round(p.carbs * m * 10) / 10;
    const fiber = Math.round(p.fiber * m * 10) / 10;
    const sugar = Math.round(p.sugar * m * 10) / 10;
    const prot = Math.round(p.protein * m * 10) / 10;
    const sod = Math.round(p.sodiumMg * m);

    document.getElementById("fda-prod-name").textContent = prod.name;
    document.getElementById("fda-prod-meta").textContent = (prod.brand ? prod.brand + " \u00b7 " : "") + "Barcode: " + prod.code + (prod.nutriscore ? " \u00b7 Nutri-Score " + prod.nutriscore : "") + (prod.nova ? " \u00b7 NOVA " + prod.nova : "");
    document.getElementById("fda-serv").textContent = Math.round(grams) + "g (" + (Math.round((grams / prod.servingG) * 100) / 100) + "x of " + prod.servingLabel + ")";
    document.getElementById("fda-cal").textContent = String(cal);
    document.getElementById("fda-fat").textContent = fat + "g";
    document.getElementById("fda-fat-dv").textContent = Math.round((fat / 78) * 100) + "%";
    document.getElementById("fda-sat").textContent = sat + "g";
    document.getElementById("fda-sat-dv").textContent = Math.round((sat / 20) * 100) + "%";
    document.getElementById("fda-sod").textContent = sod + "mg";
    document.getElementById("fda-sod-dv").textContent = Math.round((sod / 2300) * 100) + "%";
    document.getElementById("fda-carb").textContent = carbs + "g";
    document.getElementById("fda-carb-dv").textContent = Math.round((carbs / 275) * 100) + "%";
    document.getElementById("fda-fib").textContent = fiber + "g";
    document.getElementById("fda-fib-dv").textContent = Math.round((fiber / 28) * 100) + "%";
    document.getElementById("fda-sug").textContent = sugar + "g";
    document.getElementById("fda-prot").textContent = prot + "g";
  }

  function renderLog() {
    const items = loadLog();
    let tc = 0, tp = 0, tcb = 0, tf = 0;
    items.forEach(i => { tc += i.cal; tp += i.p; tcb += i.c; tf += i.f; });
    logTotalsEl.textContent = Math.round(tc) + " kcal \u00b7 P " + Math.round(tp) + "g \u00b7 C " + Math.round(tcb) + "g \u00b7 F " + Math.round(tf) + "g";
    if (!items.length) {
      logEl.innerHTML = "<li style='color:var(--muted)'>No scanned foods logged today yet.</li>";
    } else {
      logEl.innerHTML = items.map((i, idx) =>
        '<li><div><strong>' + i.name + '</strong><br><span class="mono" style="font-size:0.78rem;color:var(--muted)">' + i.grams + 'g &middot; P ' + i.p + 'g C ' + i.c + 'g F ' + i.f + 'g</span></div><div class="mono" style="text-align:right"><strong>' + i.cal + ' kcal</strong><br><button class="btn-outline" data-rm="' + idx + '" style="padding:2px 7px;font-size:0.72rem;margin-top:3px">Remove</button></div></li>'
      ).join("");
      logEl.querySelectorAll("[data-rm]").forEach(btn => {
        btn.addEventListener("click", () => {
          const arr = loadLog();
          arr.splice(Number(btn.getAttribute("data-rm")), 1);
          saveLog(arr);
          renderLog();
        });
      });
    }
  }

  function mapOFF(p) {
    const n = p.nutriments || {};
    const cal = Number(n["energy-kcal_100g"] || n["energy-kcal"] || (n["energy_100g"] ? n["energy_100g"] / 4.184 : 0)) || 0;
    const servG = parseFloat(p.serving_quantity) || 100;
    return {
      code: p.code || "N/A",
      name: p.product_name || "Unnamed Product",
      brand: p.brands || "",
      servingLabel: p.serving_size || (servG + "g"),
      servingG: servG,
      per100: {
        cal: Math.round(cal),
        fat: Number(n.fat_100g) || 0,
        satFat: Number(n["saturated-fat_100g"]) || 0,
        carbs: Number(n.carbohydrates_100g) || 0,
        fiber: Number(n.fiber_100g) || 0,
        sugar: Number(n.sugars_100g) || 0,
        protein: Number(n.proteins_100g) || 0,
        sodiumMg: Math.round((Number(n.sodium_100g) || 0) * 1000)
      },
      nutriscore: p.nutriscore_grade ? String(p.nutriscore_grade).toUpperCase() : "",
      nova: p.nova_group || ""
    };
  }

  async function runLookup(raw) {
    const q = (raw || queryEl.value || "").trim();
    if (!q) return;
    hitsEl.innerHTML = "";
    const localHit = SAMPLE_PRODUCTS.find(x => x.code === q || x.name.toLowerCase().includes(q.toLowerCase()) || x.brand.toLowerCase().includes(q.toLowerCase()));
    const isBarcode = /^\d{8,14}$/.test(q);
    statusEl.textContent = isBarcode ? "Looking up barcode " + q + " via Open Food Facts..." : "Searching Open Food Facts for \"" + q + "\"...";

    try {
      if (isBarcode) {
        const resp = await fetch("https://world.openfoodfacts.org/api/v2/product/" + encodeURIComponent(q) + ".json");
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.status === 1 && data.product) {
            const mapped = mapOFF(data.product);
            renderFDA(mapped, mapped.servingG);
            statusEl.textContent = "Live result loaded from Open Food Facts (" + mapped.code + ").";
            return;
          }
        }
      } else {
        const resp = await fetch("https://world.openfoodfacts.org/cgi/search.pl?search_terms=" + encodeURIComponent(q) + "&search_simple=1&action=process&json=1&page_size=6");
        if (resp.ok) {
          const data = await resp.json();
          const prods = (data.products || []).filter(p => p.product_name).map(mapOFF);
          if (prods.length) {
            renderFDA(prods[0], prods[0].servingG);
            statusEl.textContent = "Showing " + prods.length + " live Open Food Facts matches:";
            hitsEl.innerHTML = prods.map((item, i) =>
              '<li><div><strong>' + item.name + '</strong> <span style="color:var(--muted);font-size:0.82rem">' + item.brand + '</span></div><button type="button" class="btn-outline" data-pick="' + i + '">Inspect</button></li>'
            ).join("");
            hitsEl.querySelectorAll("[data-pick]").forEach(btn => {
              btn.addEventListener("click", () => {
                const chosen = prods[Number(btn.getAttribute("data-pick"))];
                renderFDA(chosen, chosen.servingG);
              });
            });
            return;
          }
        }
      }
    } catch {}

    if (localHit) {
      renderFDA(localHit, localHit.servingG);
      statusEl.textContent = "Loaded from instant built-in packaged food catalog (" + localHit.code + ").";
    } else {
      statusEl.textContent = "No exact match found. Try a full 12-13 digit UPC/EAN barcode or tap a sample product below.";
    }
  }

  searchBtn.addEventListener("click", () => runLookup());
  queryEl.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); runLookup(); } });

  document.querySelectorAll("[data-sample-code]").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.getAttribute("data-sample-code");
      const found = SAMPLE_PRODUCTS.find(x => x.code === code);
      if (found) {
        queryEl.value = found.code;
        renderFDA(found, found.servingG);
        statusEl.textContent = "Loaded sample barcode " + found.code + " (" + found.name + ").";
        hitsEl.innerHTML = "";
      }
    });
  });

  document.querySelectorAll("[data-mult]").forEach(btn => {
    btn.addEventListener("click", () => {
      const mult = parseFloat(btn.getAttribute("data-mult")) || 1;
      renderFDA(activeProduct, activeProduct.servingG * mult);
    });
  });

  customGEl.addEventListener("input", () => {
    const g = Math.max(1, Number(customGEl.value) || activeProduct.servingG);
    renderFDA(activeProduct, g);
  });

  saveLogBtn.addEventListener("click", () => {
    const m = activeGrams / 100;
    const p = activeProduct.per100;
    const items = loadLog();
    items.unshift({
      name: activeProduct.name,
      grams: Math.round(activeGrams),
      cal: Math.round(p.cal * m),
      p: Math.round(p.protein * m * 10) / 10,
      c: Math.round(p.carbs * m * 10) / 10,
      f: Math.round(p.fat * m * 10) / 10
    });
    saveLog(items);
    renderLog();
  });

  clearLogBtn.addEventListener("click", () => { saveLog([]); renderLog(); });
  renderFDA(activeProduct, activeProduct.servingG);
  renderLog();
}

function initLabelCalc() {
  const box = document.getElementById("label-calc");
  if (!box) return;
  function update() {
    const baseG = Math.max(1, Number(document.getElementById("lc-base").value) || 100);
    const eatenG = Math.max(1, Number(document.getElementById("lc-eaten").value) || 100);
    const ratio = eatenG / baseG;
    const cal = Math.round((Number(document.getElementById("lc-cal").value) || 0) * ratio);
    const p = Math.round((Number(document.getElementById("lc-p").value) || 0) * ratio * 10) / 10;
    const c = Math.round((Number(document.getElementById("lc-c").value) || 0) * ratio * 10) / 10;
    const f = Math.round((Number(document.getElementById("lc-f").value) || 0) * ratio * 10) / 10;
    document.getElementById("lc-out-cal").textContent = cal + " kcal";
    document.getElementById("lc-out-p").textContent = p + "g";
    document.getElementById("lc-out-c").textContent = c + "g";
    document.getElementById("lc-out-f").textContent = f + "g";
  }
  box.addEventListener("input", update);
  update();
}

function initServingConv() {
  const box = document.getElementById("serving-conv");
  if (!box) return;
  const TO_G = { g: 1, oz: 28.3495, lb: 453.592, cup: 240, tbsp: 15, tsp: 5 };
  function update() {
    const val = Number(document.getElementById("sc-val").value) || 0;
    const unit = document.getElementById("sc-unit").value;
    const grams = val * (TO_G[unit] || 1);
    document.getElementById("sc-g").textContent = (Math.round(grams * 10) / 10) + " g";
    document.getElementById("sc-oz").textContent = (Math.round((grams / 28.3495) * 100) / 100) + " oz";
    document.getElementById("sc-tbsp").textContent = (Math.round((grams / 15) * 10) / 10) + " tbsp";
    document.getElementById("sc-cup").textContent = (Math.round((grams / 240) * 100) / 100) + " cups";
  }
  box.addEventListener("input", update);
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  initScanner();
  initLabelCalc();
  initServingConv();
});
