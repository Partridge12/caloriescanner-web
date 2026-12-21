export const SITE = {
  domain: "caloriescanner.app",
  brand: "Calorie Scanner",
  year: 2027
};

export const PAGES = [
  {
    slug: "",
    title: "Calorie Scanner: Free Barcode & Food Label Lookup (2027)",
    meta: "Scan or enter any food barcode to inspect FDA-style nutrition facts, adjust serving sizes, and log daily calories.",
    h1: "Calorie Scanner: Instant Barcode & Nutrition Label Lookup",
    eyebrow: "Open Food Facts Live API • FDA Nutrition Facts Renderer",
    lead: "Enter a UPC/EAN barcode or packaged product name to inspect exact calories, macros, % Daily Value, and Nutri-Score — with zero signup and local scan history.",
    widget: "scanner",
    sections: [
      {
        h2: "Why Packaged Food Barcodes Beat Guesswork",
        body: `<p>Packaged snacks, cereals, yogurts, and protein bars routinely vary by 20–40% across brands even when the product name looks identical. Looking up the exact 12-digit UPC or 13-digit EAN barcode via the public Open Food Facts database pulls the manufacturer's per-100g label directly into an interactive FDA-style Nutrition Facts panel.</p>
        <p>Use the serving-size multiplier (<code>0.5x</code>, <code>1x</code>, <code>1.5x</code>, <code>2x</code>) or type your exact gram weight to see true calories — especially helpful when a single bag or bottle quietly lists 2.5 servings per container.</p>`
      },
      {
        h2: "Explore Scanner Tools, App Reviews & Label Guides",
        body: `<div class="link-grid">
          <a class="link-card" href="/barcode-lookup"><strong>Barcode Lookup Tool</strong><span>Direct UPC/EAN lookup with serving multiplier &amp; scan diary.</span></a>
          <a class="link-card" href="/nutrition-label-calculator"><strong>Nutrition Label Calculator</strong><span>Scale per-100g or per-serving labels to what you actually ate.</span></a>
          <a class="link-card" href="/serving-size-converter"><strong>Serving Size Converter</strong><span>Convert grams, ounces, cups, and tablespoons instantly.</span></a>
          <a class="link-card" href="/best/barcode-calorie-scanners"><strong>Best Barcode Scanner Apps (2027)</strong><span>Compare Yuka, Cronometer, MyFitnessPal &amp; Fooducate.</span></a>
          <a class="link-card" href="/guides/how-to-read-nutrition-labels"><strong>How to Read Nutrition Labels</strong><span>Spot serving-size traps, added sugars &amp; sodium quickly.</span></a>
          <a class="link-card" href="/guides/hidden-calories-in-packaged-foods"><strong>Hidden Calories in Packaged Foods</strong><span>Common label rounding rules and multi-serving surprises.</span></a>
        </div>`
      }
    ],
    faq: [
      { q: "Where does Calorie Scanner get barcode nutrition data?", a: "Live barcode and product searches query the open-source Open Food Facts API, backed by a built-in instant catalog of popular packaged foods." },
      { q: "Is barcode scanning free without an account?", a: "Yes. Every lookup, nutrition label calculation, and local scan log entry on caloriescanner.app is 100% free and stored only in your browser." },
      { q: "Why do calories sometimes differ slightly from the printed box?", a: "Manufacturers occasionally reformulate recipes without changing the UPC, and US FDA rules allow calories to be rounded to the nearest 5 or 10 kcal on printed labels." }
    ]
  },
  {
    slug: "barcode-lookup",
    title: "Free Food Barcode Lookup & Calorie Finder (2027)",
    meta: "Search any UPC or EAN grocery barcode for instant calories, macros, %DV, and Nutri-Score. Free in your browser.",
    h1: "Free Food Barcode Lookup (2027)",
    eyebrow: "UPC & EAN Nutrition Database",
    lead: "Type a 12-digit UPC, 13-digit EAN, or brand name to load an interactive FDA nutrition facts label and adjust portion weight in grams.",
    widget: "scanner",
    sections: [
      {
        h2: "How to Get the Most Accurate Barcode Results",
        body: `<p>Always verify the serving size in grams printed on your physical package against the serving size loaded from the database. If the database lists values per 100g, weigh your portion on a kitchen scale and type that gram value into the <strong>Custom Grams</strong> field above for an exact readout.</p>
        <p>Logging fresh home-cooked meals without barcodes? Try our plain-English meal logger on <a href="https://aicaloriecounter.app">AI Calorie Counter</a>, or set daily protein, carb, and fat targets on <a href="https://macrocounter.app">Macro Counter</a>.</p>`
      }
    ]
  },
  {
    slug: "nutrition-label-calculator",
    title: "Nutrition Label Calculator: Per-Serving Macros (2027)",
    meta: "Scale any per-100g or per-serving nutrition label to the exact grams you ate. Instant calories and macros.",
    h1: "Nutrition Label Calculator (2027)",
    eyebrow: "Portion Scaling Utility",
    lead: "Enter the label's reference weight and macros, then type your actual portion in grams to get exact calories, protein, carbs, and fat.",
    widget: "label-calc",
    sections: [
      {
        h2: "When to Use a Label Calculator",
        body: `<p>European and UK labels list nutrition per 100g, while US labels list nutrition per arbitrary serving sizes like 28g, 39g, or 55g. Whenever you pour half a bowl or eat 1.4 servings, scaling by hand is tedious and error-prone. Enter the label numbers once above and adjust the grams eaten as you pour.</p>`
      }
    ]
  },
  {
    slug: "serving-size-converter",
    title: "Serving Size Converter: Grams, Ounces & Cups (2027)",
    meta: "Convert food serving sizes between grams, ounces, pounds, cups, tablespoons, and teaspoons instantly.",
    h1: "Serving Size Converter (2027)",
    eyebrow: "Kitchen Unit Converter",
    lead: "Quickly translate US label units (oz, cups, tbsp) into metric grams for cleaner calorie tracking.",
    widget: "serving-conv",
    sections: [
      {
        h2: "Weight vs. Volume: Why Grams Win for Tracking",
        body: `<p>Volume measures like cups and tablespoons work cleanly for water and milk (1 cup ≈ 240g), but dry ingredients like oats, flour, shredded cheese, and peanut butter pack differently depending on how tightly you scoop. Whenever a nutrition label lists both a volume and a gram weight (such as <code>1/2 cup (40g)</code>), trust the gram number.</p>`
      }
    ]
  },
  {
    slug: "best/barcode-calorie-scanners",
    title: "Best Barcode Calorie Scanner Apps Compared (2027)",
    meta: "Compare Yuka, Cronometer, MyFitnessPal, and Fooducate on barcode scanning, free tiers, and verified pricing.",
    h1: "Best Barcode Calorie Scanner Apps (2027)",
    eyebrow: "App Comparison • Pricing Checked December 2026",
    lead: "Which barcode food scanners still keep scanning free in 2027, and which lock it behind a paid subscription?",
    sections: [
      {
        h2: "Barcode Scanner Comparison Table",
        body: `<div class="table-wrap"><table>
          <thead><tr><th>App</th><th>Free Barcode Scan?</th><th>Primary Focus</th><th>Paid Pricing (Checked Dec 2026)</th></tr></thead>
          <tbody>
            <tr><td><a href="/tools/cronometer"><strong>Cronometer</strong></a></td><td>Yes (Free Basic)</td><td>Calorie, macro &amp; 80+ micronutrient tracking</td><td>Gold: $10.99/mo or $59.99/yr</td></tr>
            <tr><td><a href="/tools/yuka"><strong>Yuka</strong></a></td><td>Yes (Free tier)</td><td>Ingredient quality, additives &amp; Nutri-Score</td><td>Premium starts at $10/yr US (£10 UK, €10 EU)</td></tr>
            <tr><td><a href="/tools/fooducate"><strong>Fooducate</strong></a></td><td>Yes (Free tier)</td><td>A–D food grades + calorie diary</td><td>Pro ~$3.99–$9.99/mo or $29.99–$49.99/yr</td></tr>
            <tr><td><a href="/tools/myfitnesspal"><strong>MyFitnessPal</strong></a></td><td>Paid in US (Premium)</td><td>Large branded &amp; restaurant calorie DB</td><td>Premium: $19.99/mo or $79.99/yr</td></tr>
          </tbody>
        </table></div>
        <p style="font-size:0.84rem;color:var(--muted);margin-top:10px">Pricing checked December 2026 from official vendor pages and Apple App Store listings.</p>`
      }
    ]
  },
  {
    slug: "best/free-food-scanner-apps",
    title: "Best Free Food Scanner Apps for 2027",
    meta: "Find the best free barcode food scanners in 2027 that do not paywall basic UPC lookups.",
    h1: "Best Free Food Scanner Apps (2027)",
    eyebrow: "Zero-Paywall Barcode Scanning",
    lead: "After several legacy calorie trackers put barcode scanning behind paywalls, these free options still deliver fast lookups.",
    sections: [
      {
        h2: "Top Free Food Scanners Worth Using",
        body: `<ul>
          <li><strong>Calorie Scanner (this site):</strong> Free browser UPC/EAN lookup powered by Open Food Facts with live FDA nutrition panel and serving multiplier.</li>
          <li><strong><a href="/tools/cronometer">Cronometer Basic ($0):</a></strong> Free barcode scanning paired with clean USDA/NCCDB nutrition entries.</li>
          <li><strong><a href="/tools/yuka">Yuka Free ($0):</a></strong> Instant grocery-aisle barcode scanning for additives, sugar, salt, and healthier swaps (Premium starts at $10/yr US, checked December 2026).</li>
          <li><strong><a href="/tools/fooducate">Fooducate Free ($0):</a></strong> Letter grades (A through D) plus simple calorie logging.</li>
        </ul>`
      }
    ]
  },
  {
    slug: "tools/yuka",
    title: "Yuka App Review: Scanning, Scores & Pricing (2027)",
    meta: "Yuka app review for 2027: how its 0–100 food score works, free barcode scanning, and $10/yr Premium pricing.",
    h1: "Yuka App Review (2027)",
    eyebrow: "App Review • Pricing Checked December 2026",
    lead: "Fast grocery-aisle ingredient and additive scoring — great for product selection, though not a full daily calorie diary.",
    sections: [
      {
        h2: "Pricing & What Yuka Actually Measures",
        body: `<p>Yuka's core barcode scanner is <strong>free</strong> on iOS and Android. Its optional Premium membership starts at <strong>$10/year in the US</strong> (£10 UK, €10 Europe, $25 CAD, $20 AUD; official pricing checked December 2026 at help.yuka.io) and adds offline mode, search without scanning, and dietary preference alerts.</p>
        <p>Yuka scores food products from 0 to 100 based on nutritional quality (60%, modeled on Nutri-Score), presence of additives (30%), and organic status (10%). Because it does not track daily calorie budgets or macro totals, many shoppers pair Yuka at the supermarket with <a href="/tools/cronometer">Cronometer</a> or our browser <a href="/">Calorie Scanner</a> at home.</p>`
      }
    ]
  },
  {
    slug: "tools/cronometer",
    title: "Cronometer Review: Barcode Scanner & Pricing (2027)",
    meta: "Cronometer review for 2027 covering its free barcode scanner, verified lab database, and Gold pricing ($59.99/yr).",
    h1: "Cronometer Review (2027)",
    eyebrow: "App Review • Pricing Checked December 2026",
    lead: "One of the few full-featured calorie trackers that still includes free barcode scanning and curated lab data.",
    sections: [
      {
        h2: "Barcode Accuracy & Gold Pricing (Checked December 2026)",
        body: `<p>Cronometer Basic is <strong>$0</strong> and keeps barcode scanning unlocked. Cronometer Gold is <strong>$10.99/month or $59.99/year</strong> ($4.99/month billed annually; official pricing checked December 2026 at cronometer.com/gold). When a packaged barcode is missing, Cronometer lets you snap the nutrition label so staff can review and add it cleanly.</p>`
      }
    ]
  },
  {
    slug: "tools/myfitnesspal",
    title: "MyFitnessPal Review: Barcode Access & Pricing (2027)",
    meta: "MyFitnessPal barcode scanner review for 2027: Premium pricing ($79.99/yr), database breadth, and free alternatives.",
    h1: "MyFitnessPal Review (2027)",
    eyebrow: "App Review • Pricing Checked December 2026",
    lead: "Huge packaged food coverage, but barcode scanning is gated behind a $79.99/year Premium plan in the US.",
    sections: [
      {
        h2: "Pricing & Tradeoffs (Checked December 2026)",
        body: `<p>MyFitnessPal Premium costs <strong>$19.99/month or $79.99/year</strong> (official pricing checked December 2026 at myfitnesspal.com/premium). While its packaged food catalog is massive, users who mainly want quick free barcode lookups are usually better served by <a href="/tools/cronometer">Cronometer Basic</a> or our free web <a href="/barcode-lookup">Barcode Lookup</a>.</p>`
      }
    ]
  },
  {
    slug: "tools/fooducate",
    title: "Fooducate Review: Food Grades & Pricing (2027)",
    meta: "Fooducate app review for 2027: A–D nutrition grades, barcode scanner, calorie tracking, and Pro pricing.",
    h1: "Fooducate Review (2027)",
    eyebrow: "App Review • Pricing Checked December 2026",
    lead: "Combines supermarket barcode grading (A to D) with a straightforward daily calorie and macro tracker.",
    sections: [
      {
        h2: "Features & Pro Pricing (Checked December 2026)",
        body: `<p>Fooducate offers a free tier with barcode scanning and basic food logging. Paid Fooducate Pro tiers on the Apple App Store list from <strong>$3.99–$9.99/month or $29.99–$49.99/year</strong>, alongside smaller add-on packs such as Gluten &amp; Allergies at $2.99 (pricing checked December 2026). It sits squarely between Yuka's ingredient grading and a full calorie diary.</p>`
      }
    ]
  },
  {
    slug: "guides/how-to-read-nutrition-labels",
    title: "How to Read Nutrition Labels Like a Pro (2027)",
    meta: "Step-by-step guide to reading FDA Nutrition Facts labels: serving size traps, % Daily Value, added sugars, and fiber.",
    h1: "How to Read Nutrition Labels (2027)",
    eyebrow: "Label Literacy Guide",
    lead: "Four numbers on every Nutrition Facts panel tell 90% of the story — once you know where food brands hide extra calories.",
    sections: [
      {
        h2: "The 4-Step Label Check",
        body: `<ol>
          <li><strong>Start at Servings Per Container:</strong> A single muffin, bottled tea, or snack bag often lists 2–3 servings. Multiply calories by the whole package if you plan to finish it.</li>
          <li><strong>Check the Gram Weight:</strong> Use the gram figure in parentheses (e.g., <code>39g</code>) rather than vague counts like "about 15 chips."</li>
          <li><strong>Compare Protein &amp; Fiber to Calories:</strong> Higher protein and dietary fiber slow digestion and keep hunger steady.</li>
          <li><strong>Read Added Sugars &amp; Sodium %DV:</strong> As a quick rule of thumb, 5% DV or less is low and 20% DV or more is high per serving.</li>
        </ol>`
      }
    ]
  },
  {
    slug: "guides/net-carbs-vs-total-carbs",
    title: "Net Carbs vs Total Carbs Explained Clearly (2027)",
    meta: "Learn the exact formula for net carbs, how fiber and sugar alcohols affect calories, and when total carbs matter more.",
    h1: "Net Carbs vs Total Carbs (2027)",
    eyebrow: "Nutrition Label Guide",
    lead: "Why a protein bar can claim 4g net carbs on the front while listing 22g total carbohydrates on the back.",
    sections: [
      {
        h2: "How Net Carbs Are Calculated",
        body: `<p>On US Nutrition Facts labels, <strong>Total Carbohydrate</strong> includes starch, sugar, dietary fiber, and sugar alcohols. Brands calculate "net carbs" by subtracting dietary fiber (and often all or half of sugar alcohols such as erythritol or maltitol) from total carbs.</p>
        <p>Keep two caveats in mind: first, EU and UK labels already list fiber separately from carbohydrates, so you should never subtract fiber a second time on European packages. Second, soluble corn fiber and sugar alcohols like maltitol still contribute 1.5–3 kcal per gram — so total calories on the label always matter for fat loss.</p>`
      }
    ]
  },
  {
    slug: "guides/hidden-calories-in-packaged-foods",
    title: "Hidden Calories in Packaged Foods to Watch (2027)",
    meta: "Spot FDA 0-calorie cooking spray rounding, multi-serving snacks, and liquid calories that stall fat loss.",
    h1: "Hidden Calories in Packaged Foods (2027)",
    eyebrow: "Calorie Accuracy Guide",
    lead: "Legal rounding rules and tiny serving sizes can add 200–400 uncounted calories to an otherwise careful food diary.",
    sections: [
      {
        h2: "Top 5 Packaged Food Calorie Traps",
        body: `<ul>
          <li><strong>"0-Calorie" Cooking Sprays:</strong> FDA rules allow foods with fewer than 5 kcal per serving to round down to 0. A spray serving is often 1/4 second (0.25g); a 4-second coat of oil adds ~35–45 kcal.</li>
          <li><strong>Granola &amp; Trail Mix:</strong> Standard servings are tiny (1/4 to 1/3 cup, ~30g). Filling a regular cereal bowl can easily reach 500–650 kcal.</li>
          <li><strong>Bottled Smoothies &amp; Coffee Drinks:</strong> Many 15–16 oz bottles list 2 servings per bottle.</li>
          <li><strong>Salad Dressings &amp; Dipping Sauces:</strong> A 2 tbsp serving is smaller than most restaurant ramekins.</li>
          <li><strong>"Keto" &amp; "High-Protein" Snacks:</strong> Low net carbs does not mean low calories — nut-based snacks are still dense in fat (9 kcal/g).</li>
        </ul>`
      }
    ]
  },
  {
    slug: "about",
    title: "About Calorie Scanner: Open Food Facts & Accuracy",
    meta: "How caloriescanner.app fetches live barcode nutrition data from Open Food Facts and computes % Daily Value.",
    h1: "About Calorie Scanner",
    eyebrow: "Data Sources & Transparency",
    lead: "Free, fast, account-free barcode lookup built on open nutrition data.",
    sections: [
      {
        h2: "How Our Data Pipeline Works",
        body: `<p>Live barcode and product searches query the community-maintained Open Food Facts API directly from your browser, paired with an instant built-in catalog of popular packaged products. Daily Value percentages use standard US FDA 2,000-calorie reference values (78g total fat, 20g saturated fat, 2,300mg sodium, 275g total carbohydrate, 28g dietary fiber).</p>
        <p>App pricing on our review pages is verified from official vendor pages and App Store listings (checked December 2026). For plain-English home meal logging, visit <a href="https://aicaloriecounter.app">aicaloriecounter.app</a>; for macro ratio planning, visit <a href="https://macrocounter.app">macrocounter.app</a>.</p>`
      }
    ]
  },
  {
    slug: "privacy",
    title: "Privacy Policy: Zero Accounts & Local Scan History",
    meta: "caloriescanner.app requires no signup and keeps your daily scan log strictly in your own browser localStorage.",
    h1: "Privacy Policy",
    eyebrow: "Client-Side Privacy",
    lead: "Your scan log stays on your device. No account, no email, and no server-side food diary.",
    sections: [
      {
        h2: "Local Storage & External Lookups",
        body: `<p>Your daily scan log is saved exclusively inside your browser's <code>localStorage</code> and can be cleared with one click. When you run a live barcode or product search, your browser sends only that barcode or search term directly to the public Open Food Facts API to retrieve product nutrition facts.</p>`
      }
    ]
  }
];
