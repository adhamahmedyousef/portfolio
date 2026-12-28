(() => {
  "use strict";
  const $ = (s) => document.querySelector(s),
    el = $("#store"),
    data = document.body.dataset,
    local = !!$("meta[name=volt-local]"),
    root = data.root.replace(/\/?$/, "/"),
    I = (n) => window.icons[n] || "",
    esc = (s) =>
      String(s ?? "").replace(/[&<>"']/g, (x) => "&#" + x.charCodeAt(0) + ";"),
    money = (c) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: data.currency || "USD",
        minimumFractionDigits: c % 100 ? 2 : 0,
      }).format(c / 100),
    asset = (n) => data.assets.replace("pulse-pro.webp", n + ".webp");
  if (!el) return;
  const products = [...document.querySelectorAll("#inventory article")]
    .map((a) => {
      let d = a.dataset,
        p = window.specs.find((x) => x.handle === d.key),
        variants = [...a.children].map((s) => ({
          id: s.dataset.id,
          label: s.dataset.title,
          price: +s.dataset.price,
          available: s.dataset.available === "true",
        }));
      return {
        ...p,
        ...d,
        img: d.image || asset(d.key),
        variants,
        v: variants.find((v) => v.available) || variants[0],
      };
    })
    .filter((p) => p.v && (p.image || p.handle));
  const get = (k) => products.find((p) => p.key === k),
    panel = $("#panel"),
    page = el.dataset.page,
    ic = (action, name, label, cl = "") =>
      `<button class="icon ${cl}" data-act="${action}" aria-label="${esc(label)}" title="${esc(label)}">${I(name)}</button>`,
    link = (p, txt) => `<a href="${esc(p.url)}">${txt}</a>`,
    img = (p, cls = "", src = p.img) =>
      `<img class="${cls}" src="${esc(src)}" alt="${esc(p.name)}" width="600" height="600">`,
    buttons = (a) =>
      a
        .map(([id, title]) => `<button data-act="${id}">${title}</button>`)
        .join(""),
    logo = `<a class="logo" aria-label="VOLT home" href="${root}"><svg viewBox="0 0 150 36" fill="currentColor" aria-hidden="true"><path fill="var(--lime)" d="M0 1h12l5 22L34 1h13L20 35H8Z"/><path fill-rule="evenodd" d="M54 1h18q10 0 7 11l-3 12q-3 11-13 11H44q-10 0-7-11l4-13Q44 1 54 1Zm1 9q-3 0-4 3l-3 10q-1 3 2 3h12q3 0 4-3l3-10q1-3-2-3ZM87 1h11l-7 25h21l-3 9H77zm20 0h42l-3 9h-15l-7 25h-11l7-25h-16z"/></svg></a>`;
  let saved = JSON.parse(localStorage.voltSaved || "[]").filter(get),
    compare = JSON.parse(localStorage.voltCompare || "[]").filter(get),
    slide = 0,
    bag = { items: [], item_count: 0 },
    timer,
    modelStop,
    selected,
    cat = "All",
    query = "",
    limit = 0,
    sort = "",
    stock = false;
  const categories = [
      "All",
      ...new Set(products.map((p) => p.type).filter(Boolean)),
    ],
    catTitle = (x) =>
      x === "All" ? "Shop all" : x === "Desk" ? "Desk setup" : esc(x),
    nav = categories
      .map(
        (c) =>
          `<a href="${root}collections/all/?category=${encodeURIComponent(c)}">${catTitle(c)}</a>`,
      )
      .join("");
  const notify = (s) => {
    clearTimeout(timer);
    let n = $("#notice");
    (panel.open ? panel : document.body).append(n);
    n.textContent = s;
    n.classList.add("visible");
    timer = setTimeout(() => n.classList.remove("visible"), 2900);
  };
const api=async (path,b)=>{
 const store='volt.public.v1',state=JSON.parse(localStorage.getItem(store)||'{"cart":{},"orders":[]}');
 if(path==='cart/add.js'||path==='cart/change.js'){
 const k=b.id,q=path==='cart/add.js'?(state.cart[k]||0)+b.quantity:b.quantity;
 if(q>10)throw Error('Limit of 10 per item');if(q>0)state.cart[k]=q;else delete state.cart[k];
 }
 const items=Object.entries(state.cart).map(([key,quantity])=>{const p=byVariant(key);return {key,quantity,variant_id:key,product_title:p.name,final_line_price:p.v.price*quantity}});
 const cart={items,item_count:items.reduce((n,i)=>n+i.quantity,0),total_price:items.reduce((n,i)=>n+i.final_line_price,0)};
 if(path==='checkout'){
 if(b.method==='decline')throw Error('Test payment declined. Select approve to retry.');
 if(!items.length)throw Error('Your bag is empty.');
 state.orders.unshift({ref:'VOLT-'+(1001+state.orders.length),items,total:b.total,status:'Confirmed · Demo order'});state.cart={};
 }
 localStorage.setItem(store,JSON.stringify(state));
 return path==='my-orders'?state.orders:path==='checkout'?state.orders[0]:cart;
};
  function applyMode() {
    document.documentElement.classList.toggle(
      "night",
      localStorage.voltMode === "dark",
    );
  }
  applyMode();
  function header() {
    $("#nav").innerHTML =
      `<div class="wrap nav">${ic("menu", "menu", "Menu", "mobile")}${logo}<nav>${nav}</nav><div class="actions">${ic("search", "search", "Search")}${ic("mode", localStorage.voltMode === "dark" ? "sun" : "moon", "Switch theme", "wide")}${ic("saved", "heart", "Wishlist", saved.length ? "marked wide" : "wide")}<a href="${esc(data.account)}" class="icon wide" aria-label="My orders">${I("circle-user-round")}</a><button class="icon cart" data-act="bag" aria-label="Shopping bag">${I("shopping-bag")}<b id="count">${bag.item_count}</b></button></div></div>`;
  }
  header();
  $("#foot").innerHTML =
    `<div class="wrap service">${I("truck")}<span>${esc(el.dataset.note)}</span>${I("rotate-ccw")}<span>30-day returns</span>${I("shield-check")}<span>2-year warranty</span></div><div class="wrap foot">${logo}<div>${buttons(
      [
        ["finder", "Product finder"],
        ["compare", "Compare"],
        ["saved", "Wishlist"],
        ["care", "Shipping & returns"],
      ],
    )}<a href="${esc(data.account)}">Orders</a></div><small>VOLT · Interactive demo</small></div>`;
  function open(title, content, cl = "") {
    document.body.append($("#notice"));
    panel.className = cl;
    panel.innerHTML = `<div class="panelTitle"><h2>${title}</h2>${ic("close", "x", "Close")}</div>${content}`;
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
  }
  panel.onclose = () => {
    modelStop?.();
    modelStop = null;
    document.body.append($("#notice"));
    panel.innerHTML = "";
  };
  panel.onclick = (e) => {
    if (e.target === panel && e.clientX < panel.getBoundingClientRect().left)
      panel.close();
  };
  function card(p, i) {
    return `<article class="product"><div class="photo">${link(p, img(p))}${!p.v.available ? "<span>Sold out</span>" : p.key === "air-mini" || p.key === "arc-one" ? "<span>New</span>" : ""}${ic("heart:" + p.key, "heart", "Save " + p.name, saved.includes(p.key) ? "marked" : "")}${ic("choose:" + p.key, "scale", "Compare " + p.name, compare.includes(p.key) ? "chosen" : "")}</div><div class="meta"><div>${link(p, esc(p.name))}<p>${money(p.v.price)}</p></div>${p.v.available ? ic("add:" + p.v.id, "plus", "Add " + p.name) : ""}</div></article>`;
  }
  const campaign = ["pulse-pro", "arc-one", "air-mini"]
    .map(get)
    .filter(Boolean);
  if (campaign.some((p) => p.key === el.dataset.feature))
    campaign.sort(
      (a, b) =>
        Number(b.key === el.dataset.feature) -
        Number(a.key === el.dataset.feature),
    );
  function hero() {
    const p = campaign[slide],
      id = p.key,
      headphones = id === "pulse-pro";
    $("#hero").innerHTML =
      `<img class="campaign" fetchpriority="high" width="1672" height="941" src="${asset("hero-" + id)}" alt="${esc(p.name)}"><div class="wrap heroIn"><div class="copy"><div class="kicker"><i></i>New arrival</div><h1>${esc(p.name)}</h1><p>${esc(p.desc)}</p><div class="heroActions"><a class="primary" href="${esc(p.url)}">Shop ${esc(p.name)} ${I("arrow-up-right")}</a>${headphones ? '<button data-act="model">' + I("box") + " Explore in 3D</button>" : '<button data-act="compare">' + I("scale") + " Compare</button>"}</div></div><div class="controls">${ic("prev", "arrow-left", "Previous product")}${ic("next", "arrow-right", "Next product")}<div class="progress">${campaign.map((v, i) => `<button aria-label="Show ${esc(v.name)}" class="${slide === i ? "on" : ""}" data-act="slide:${i}"></button>`).join("")}</div><small>0${slide + 1} / 0${campaign.length}</small></div></div>`;
  }
  function home() {
    el.innerHTML = `${campaign.length ? '<section id="hero" aria-label="Featured products" aria-live="polite"></section>' : ""}<section class="wrap shelf"><div class="sectionTitle"><h2>${esc(el.dataset.heading || "Best sellers")}</h2><a href="${root}collections/all/">View all ${I("arrow-right")}</a></div><div class="grid">${[
      ...products,
    ]
      .sort(
        (a, b) =>
          [
            "air-mini",
            "arc-one",
            "echo-go",
            "type-68",
            "pulse-pro",
            "drift",
          ].indexOf(a.key) -
          [
            "air-mini",
            "arc-one",
            "echo-go",
            "type-68",
            "pulse-pro",
            "drift",
          ].indexOf(b.key),
      )
      .slice(0, 4)
      .map(card)
      .join(
        "",
      )}</div><div class="help"><div><h2>Which one fits your day?</h2><p>Tell us where you’ll use it and what you want to spend.</p></div><button class="primary" data-act="finder">${I("sparkles")} Ask VOLT AI</button></div></section>`;
    if (campaign.length) hero();
  }
  function product(p) {
    selected = p;
    el.innerHTML = `<div class="wrap detail"><div class="detailPhoto">${img(p)}${ic("zoom", "zoom-in", "Zoom")} ${p.key === "pulse-pro" ? '<button class="pill" data-act="model">' + I("box") + " Explore in 3D</button>" : ""}</div><div><a href="${root}collections/all/">Shop all</a> / ${esc(p.type)}<h1>${esc(p.name)}</h1><h3 id="price">${money(p.v.price)}</h3><p>${esc(p.desc)}</p><div id="opts">${p.variants.map((v) => `<button class="pill ${v === p.v ? "active" : ""}" data-act="variant:${v.id}">${esc(v.label === "Default Title" ? p.color || "Standard" : v.label)}</button>`).join("")}</div><div class="buy"><button class="primary" id="add" data-act="add:${p.v.id}" ${p.v.available ? "" : "disabled"}>${p.v.available ? "Add to bag" : "Sold out"} ${I("shopping-bag")}</button>${ic("heart:" + p.key, "heart", "Save " + p.name, saved.includes(p.key) ? "marked" : "")}</div><button class="compareBtn" data-act="choose:${p.key}">${I("scale")} Compare products</button>${p.battery ? "<details open><summary>Specifications</summary>" + spec(p) + "</details>" : ""}<details><summary>Delivery & returns</summary>${care()}</details></div></div>${campaign.includes(p) ? '<div class="wrap banner">' + img(p, "", asset("hero-" + p.key)) + "</div>" : ""}<div class="wrap shelf"><h2>You might also like</h2><div class="grid">${products
      .filter((v) => p !== v)
      .slice(0, 4)
      .map(card)
      .join("")}</div></div>`;
  }
  const detailRow = (a, b) =>
      `<div class="line"><span>${esc(a)}</span><strong>${esc(b)}</strong></div>`,
    spec = (p) =>
      detailRow("Battery", p.battery) +
      detailRow("Connection", p.connection) +
      detailRow("Weight", p.weight),
    care = () =>
      `<p>${esc(el.dataset.note)}. Standard delivery takes 3 to 5 business days. Return items in their original condition within 30 days of delivery. Manufacturing defects are covered for two years.</p>`;
  function match(p, s) {
    return [p.name, p.type, p.desc, p.keywords, p.ar, p.color]
      .join(" ")
      .toLowerCase()
      .includes(s.trim().toLowerCase());
  }
  function results() {
    const list = products.filter(
      (p) =>
        (cat === "All" || p.type === cat) &&
        match(p, query) &&
        (!limit || p.v.price <= limit * 100) &&
        (!stock || p.v.available),
    );
    if (sort)
      list.sort((a, b) => (a.v.price - b.v.price) * (sort === "asc" ? 1 : -1));
    $("#results").innerHTML =
      list.map(card).join("") || "<p>No matches. Try another search.</p>";
  }
  function collection() {
    const params = new URLSearchParams(location.search);
    cat = params.get("category") || "All";
    query = params.get("q") || "";
    el.innerHTML = `<section class="wrap shelf"><div class="sectionTitle"><h1>Shop all</h1><button data-act="compare">${I("scale")} Compare</button></div><div class="filters"><select aria-label="Category" id="category">${categories.map((c) => `<option value="${esc(c)}" ${cat === c ? "selected" : ""}>${catTitle(c)}</option>`).join("")}</select><input placeholder="Search products" aria-label="Search products" id="keyword" value="${esc(query)}"><input type="number" aria-label="Maximum price" placeholder="Max price" min="1" id="max"><select aria-label="Sort" id="sort"><option value="">Featured</option><option value="asc">Price low to high</option><option value="desc">Price high to low</option></select><label><input type="checkbox" id="stock"> In stock</label></div><div class="grid" id="results"></div></section>`;
    $(".filters").oninput = () => {
      cat = $("#category").value;
      query = $("#keyword").value;
      limit = +$("#max").value;
      sort = $("#sort").value;
      stock = $("#stock").checked;
      results();
    };
    results();
  }
  const mini = (p) =>
    `<div class="row">${link(p, img(p))}<div>${link(p, esc(p.name))}<p>${money(p.v.price)}</p></div>${p.v.available ? ic("add:" + p.v.id, "plus", "Add " + p.name) : "Sold out"}</div>`;
  function wishlist() {
    open(
      "Wishlist",
      saved
        .map((k) =>
          mini(get(k)).replace(
            "</div>",
            ic("heart:" + k, "trash-2", "Remove from wishlist") + "</div>",
          ),
        )
        .join("") || "<p>Tap the heart on a product to save it here.</p>",
      "saved",
    );
  }
  function compareView() {
    open(
      "Compare",
      `<div class="versus">${compare
        .map((k) => {
          let p = get(k);
          return (
            "<div>" +
            img(p) +
            "<h3>" +
            esc(p.name) +
            "</h3>" +
            money(p.v.price) +
            spec(p) +
            ic("choose:" + k, "x", "Remove " + p.name) +
            "</div>"
          );
        })
        .join(
          "",
        )}</div>${compare.length < 3 ? "<p>Pick up to three products</p>" + buttons(products.filter((p) => !compare.includes(p.key)).map((p) => ["choose:" + p.key, "+ " + esc(p.name)])) : ""}`,
      "modal comparison",
    );
  }
  function finder(ask) {
    open(
      ask ? "VOLT AI" : "Search",
      `${ask ? '<p class="aiIntro">Tell me what you need and your budget. I can compare products or find a cheaper option.</p>' : ""}<form class="ask"><input dir="auto" autocomplete="off" maxlength="300" id="term" aria-label="Search" placeholder="${ask ? "Headphones for flights under $300" : "Search products"}"><button class="icon" aria-label="Go">${I("arrow-right")}</button></form>${
        ask
          ? buttons([
              ["sample:0", "For running"],
              ["sample:1", "For coding"],
              ["sample:2", "Under $100"],
            ])
          : ""
      }<div id="found" aria-live="polite"></div>`,
    );
    const input = $("#term"),
      out = $("#found");
    input.focus();
    const search = () =>
      (out.innerHTML =
        products
          .filter((p) => match(p, input.value))
          .map(mini)
          .join("") || "<p>No results</p>");
    if (ask) panel.classList.add("advisor");
    if (!ask) {
      input.oninput = search;
      search();
    }
    let previous = [],
      seq = 0;
    $(".ask").onsubmit = async (e) => {
      e.preventDefault();
      if (!ask) return search();
      let q = input.value
        .trim()
        .toLowerCase()
        .replace(/[٠-٩]/g, (n) => "٠١٢٣٤٥٦٧٨٩".indexOf(n));
      if (!q) return;
      const request = ++seq;
      out.innerHTML = "<p>Checking the collection…</p>";
      const ar = /[ء-ي]/.test(q),
        say = (en, arabic) => (ar ? arabic : en);
      const result = (message, items = []) => {
        if (request !== seq || !out.isConnected) return;
        if (items.length) previous = items;
        out.innerHTML =
          '<section class="aiResult"><b>VOLT AI</b><p dir="auto">' +
          esc(message).replace(
            /\$[0-9,.]+/g,
            (m) => '<bdi dir="ltr">' + m + "</bdi>",
          ) +
          "</p></section>" +
          items
            .map(
              (p) =>
                mini(p) +
                '<p class="aiSpec" dir="auto">' +
                esc(ar ? p.ar || p.desc : p.desc) +
                '<br><bdi dir="ltr">' +
                esc(
                  [p.battery, p.connection, p.weight]
                    .filter(Boolean)
                    .join(" / "),
                ) +
                "</bdi></p>",
            )
            .join("");
      };
      if (/track.*order|where.*order|طلبي|تتبع الطلب/.test(q)) {
        result(
          say(
            "Sign in with your checkout email to see your orders and any available tracking details.",
            "سجّل دخولك بإيميل الشراء لمراجعة الطلبات وبيانات التتبع المتاحة.",
          ),
        );
        out.insertAdjacentHTML(
          "beforeend",
          '<a class="primary" href="' + esc(data.account) + '">My orders</a>',
        );
        return;
      }
      const named = products.filter(
        (p) => q.includes(p.name.toLowerCase()) || q.includes(p.key),
      );
      const max =
        q.match(
          /(?:under|up to|below|less than|budget(?: of)?|max(?:imum)?|أقل من|اقل من|لحد|حدود|ميزانيتي|بحد أقصى|تحت|\$)\s*\$?\s*(\d+(?:\.\d+)?)/,
        ) || q.match(/(\d+(?:\.\d+)?)\s*(?:usd|دولار|\$)/);
      const cheaper = /cheaper|less expensive|ارخص|أرخص/.test(q);
      const cap = max
        ? Math.round(+max[1] * 100) -
          (/under|less than|below|تحت|أقل من|اقل من/.test(q) ? 1 : 0)
        : cheaper && previous.length
          ? previous[0].v.price - 1
          : Infinity;
      const inStock = products.filter((p) => p.v.available);
      const eligible = inStock
        .filter((p) => p.v.price <= cap)
        .sort((a, b) => a.v.price - b.v.price);
      if (!eligible.length)
        return result(
          say(
            "Nothing in stock fits that budget. Try a higher limit.",
            "مفيش منتج متاح في الميزانية دي. جرّب تزود الحد شوية.",
          ),
        );
      const show = (items) =>
        result(
          items.length > 1
            ? say(
                "Compare the prices and specs below.",
                "قارن الأسعار والمواصفات دي.",
              )
            : say("Here’s the closest match in stock.", "ده أقرب اختيار متاح."),
          items,
        );
      if (cheaper && previous.length) {
        const alternatives = eligible.filter(
          (p) =>
            ["air-mini", "pulse-pro"].includes(previous[0].key) &&
            ["air-mini", "pulse-pro"].includes(p.key) &&
            p.v.price < previous[0].v.price,
        );
        return alternatives.length
          ? show(alternatives.slice(0, 2))
          : result(
              say(
                "There’s no cheaper option in that category.",
                "مفيش اختيار أرخص في نفس الفئة.",
              ),
            );
      }
      if (
        /battery|weight|وزن|بطاري/.test(q) &&
        !named.length &&
        previous.length &&
        !max
      )
        return show(previous);
      if (named.length)
        return named.some((p) => !eligible.includes(p))
          ? result(
              say(
                "One of those products is unavailable or over budget.",
                "منتج من دول خارج الميزانية أو غير متاح.",
              ),
              named.filter((p) => eligible.includes(p)),
            )
          : show(named);
      const pred = window.voltAI(q);
      const first = get(pred.scores[0].handle);
      if (!pred.confident) {
        if (
          (max &&
            !q
              .replace(max[0], "")
              .replace(
                /^(please|show me|budget|حدود|في|ميزانية|بميزانية|دولار|usd|\s)+$/gi,
                "",
              )
              .trim()) ||
          /cheapest|أرخص|ارخص/.test(q)
        )
          return show(eligible.slice(0, 2));
        return result(
          say(
            "I’m not sure which product fits. Try describing what you’ll use it for, like typing, running or noise cancellation.",
            "مش واضح أنهي منتج يناسبك. جرّب توصف استخدامك زي الكتابة أو الجري أو عزل الضوضاء.",
          ),
        );
      }
      if (!eligible.includes(first))
        return result(
          say(
            "The closest match is out of stock or over your budget. Try a different budget or use case.",
            "أقرب منتج خارج الميزانية أو غير متاح. جرّب ميزانية أو استخدام تاني.",
          ),
        );
      const picks = pred.scores
        .filter(
          (x, i) =>
            i === 0 || (x.score > 1.25 && x.score > pred.scores[0].score * 0.7),
        )
        .map((x) => get(x.handle))
        .filter((p) => eligible.includes(p))
        .slice(0, 2);
      if (data.ask?.startsWith("/") && !data.ask.startsWith("//")) {
        try {
          const r = await api(data.ask, { q });
          picks.sort(
            (a, b) => r.handles.indexOf(a.key) - r.handles.indexOf(b.key),
          );
        } catch {}
      }
      if (picks.length > 1) return show(picks);
      const p = picks[0];
      const note = ar
        ? "أنسب اختيار ليك " +
          p.name +
          " بسعر " +
          money(p.v.price) +
          ". " +
          (max
            ? "متبقي من ميزانيتك " +
              money(Math.round(+max[1] * 100) - p.v.price) +
              " قبل الشحن."
            : "")
        : "I’d pick " +
          p.name +
          " for " +
          money(p.v.price) +
          ". " +
          (max
            ? money(Math.round(+max[1] * 100) - p.v.price) +
              " left before shipping."
            : "");
      result(note, [p]);
    };
  }
  async function refresh() {
    bag = await api("cart.js");
    $("#count").textContent = bag.item_count;
  }
  const byVariant = (id) =>
    products.find((p) => p.variants.some((v) => v.id == id));
  function bagLines(edit) {
    return bag.items
      .map((v) => {
        let p = byVariant(v.variant_id);
        return `<div class="row">${p ? img(p) : ""}<div>${esc(v.product_title)}${edit ? `<div class="qty">${ic("qty:" + v.key + ":-1", "minus", "Decrease")}${v.quantity}${ic("qty:" + v.key + ":1", "plus", "Increase")}${ic("qty:" + v.key + ":remove", "trash-2", "Remove")}</div>` : " × " + v.quantity}</div>${money(v.final_line_price)}</div>`;
      })
      .join("");
  }
  function bagView() {
    open(
      "Shopping bag",
      bag.item_count
        ? bagLines(true) +
            detailRow("Subtotal", money(bag.total_price)) +
            `<p>Shipping and discount codes at checkout.</p><form action="${root}cart" method="post"><button class="primary full" name="checkout" ${local ? 'type="button" data-act="checkout"' : 'type="submit"'}>Checkout ${I("arrow-right")}</button></form>`
        : `<p>Your bag is empty.</p><a class="primary" href="${root}collections/all/">Shop all</a>`,
      "bag",
    );
  }
  function checkout() {
    if (!bag.item_count) {
      location.replace(root);
      return;
    }
    el.innerHTML = `<section class="wrap narrow"><h1>Test checkout</h1><p>Demo only. Use fictional details. No payment or shipment. Use fictional details.</p>${bagLines(false)}<form id="pay"><input required value="Demo shopper" aria-label="Recipient"><input required value="Sample address" aria-label="Address"><input placeholder="Discount code (try VOLT10)" id="coupon" aria-label="Discount code"><select id="method" aria-label="Test payment"><option value="approve">Test payment · approve</option><option value="decline">Test payment · decline</option></select><div id="summary"></div><button class="primary full">Place test order</button></form></section>`;
    let total;
    const update = () => {
      const sub = bag.total_price,
        code = $("#coupon").value.trim().toUpperCase(),
        disc = code === "VOLT10" ? Math.round(sub * 0.1) : 0,
        ship = sub >= 15000 ? 0 : 900;
      total = sub + ship - disc;
      $("#summary").innerHTML =
        detailRow("Subtotal", money(sub)) +
        detailRow("Shipping", money(ship)) +
        detailRow("Discount", code && !disc ? "Invalid code" : money(disc)) +
        detailRow("Total", money(total));
    };
    $("#coupon").oninput = update;
    update();
    $("#pay").onsubmit = async (e) => {
      e.preventDefault();
      let b = e.submitter;
      b.disabled = true;
      try {
        let r = await api("checkout", {
          total,
          code: $("#coupon").value,
          method: $("#method").value,
        });
        location.href = root+"account/?order=" + r.ref;
      } catch (e) {
        notify(e.message);
        b.disabled = false;
      }
    };
  }
  async function orders(admin = false) {
    const r = admin
      ? await api("overview")
      : { orders: await api("my-orders") };
    el.innerHTML = `<section class="wrap narrow"><h1>${admin ? "Demo admin" : "Your orders"}</h1><p>${admin ? "Local test data only." : "Test orders saved for this browser."}</p>${admin ? detailRow("Test sales", money(r.orders.reduce((s, o) => s + o.total, 0))) + "<h2>Inventory</h2>" + r.stock.map((v) => `<div class="line">${esc(byVariant(v.id)?.name)}<input aria-label="Quantity ${v.id}" type="number" min="0" value="${v.qty}" id="units${v.id}"><button data-act="save:${v.id}">Save</button></div>`).join("") + "<h2>Orders</h2>" : ""}${r.orders.map((o) => `<article class="receipt">${detailRow(o.ref, money(o.total))}<p>${o.items.map((v) => esc(v.product_title) + " × " + v.quantity).join(", ")}</p><strong>${o.status}</strong> ${admin && o.status !== "Delivered" ? '<button class="pill" data-act="advance:' + o.ref + ":" + o.status + '">Advance order</button>' : ""}</article>`).join("") || "<p>No orders yet.</p>"}</section>`;
  }
  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const [act, ...args] = btn.dataset.act.split(":"),
      k = args[0];
    try {
      switch (act) {
        case "menu":
          open(
            "Menu",
            `<div class="menu">${nav}${buttons([
              ["saved", "Wishlist"],
              ["compare", "Compare"],
              ["finder", "Find my gear"],
              ["mode", "Switch theme"],
            ])}<a href="${esc(data.account)}">Orders</a></div>`,
          );
          break;
        case "mode":
          localStorage.voltMode =
            localStorage.voltMode === "dark" ? "light" : "dark";
          applyMode();
          header();
          break;
        case "care":
          open("Shipping & returns", care());
          break;
        case "search":
        case "finder":
          finder(act === "finder");
          break;
        case "sample":
          $("#term").value = [
            "Earbuds for running",
            "A keyboard for coding",
            "Under $100",
          ][k];
          $(".ask").requestSubmit();
          break;
        case "close":
          panel.close();
          break;
        case "next":
        case "prev":
        case "slide":
          slide =
            k !== undefined
              ? +k
              : (slide + (act === "prev" ? -1 : 1) + campaign.length) %
                campaign.length;
          hero();
          break;
        case "heart":
          saved = saved.includes(k)
            ? saved.filter((x) => x !== k)
            : [...saved, k];
          localStorage.voltSaved = JSON.stringify(saved);
          header();
          document
            .querySelectorAll('[data-act="heart:' + k + '"]')
            .forEach((b) => b.classList.toggle("marked", saved.includes(k)));
          if (panel.open && panel.classList.contains("saved")) wishlist();
          notify(
            saved.includes(k) ? "Saved to wishlist" : "Removed from wishlist",
          );
          break;
        case "saved":
          wishlist();
          break;
        case "choose":
          if (compare.includes(k)) compare = compare.filter((x) => x !== k);
          else if (compare.length < 3) compare.push(k);
          else return notify("Remove an item to compare another.");
          localStorage.voltCompare = JSON.stringify(compare);
          document
            .querySelectorAll('[data-act="choose:' + k + '"]')
            .forEach((b) => b.classList.toggle("chosen", compare.includes(k)));
          compareView();
          break;
        case "compare":
          compareView();
          break;
        case "variant":
          selected.v = selected.variants.find((v) => v.id === k);
          product(selected);
          break;
        case "zoom":
          open(esc(selected.name), img(selected, "zoom"), "modal");
          break;
        case "model": {
          open(
            "Pulse Pro · 3D",
            '<div id="stage">Loading model…</div><p>Drag to rotate the concept model. Scroll to zoom.</p>',
            "modal",
          );
          const stage = $("#stage");
          try {
            let mod = await import(data.model);
            if (stage.isConnected) modelStop = mod.start(stage);
          } catch {
            stage.innerHTML = img(get("pulse-pro")) + "<p>3D needs WebGL.</p>";
          }
          break;
        }
        case "add":
        case "qty":
        case "bag": {
          btn.disabled = true;
          try {
            if (act === "add") await api("cart/add.js", { id: k, quantity: 1 });
            if (act === "qty") {
              let key = args.slice(0, -1).join(":"),
                op = args.at(-1);
              await api("cart/change.js", {
                id: key,
                quantity:
                  op === "remove"
                    ? 0
                    : bag.items.find((v) => v.key === key).quantity +
                      Number(op),
              });
            }
            await refresh();
            bagView();
          } finally {
            btn.disabled = false;
          }
          break;
        }
        case "checkout":
          location.href = root+"checkout/";
          break;
        case "advance":
        case "save":
          if (local) {
            await api(
              "manage",
              act === "save"
                ? { id: +k, qty: Number($("#units" + k).value) }
                : { ref: k, status: args[1] },
            );
            await orders(true);
            notify("Saved");
          }
          break;
      }
    } catch (e) {
      notify(e.message);
    }
  });
  if (page === "index") home();
  if (page === "product" && get(el.dataset.handle))
    product(get(el.dataset.handle));
  if (["search", "list-collections", "collection"].includes(page)) collection();
  if (page === "cart") home();
  if (local && page === "admin") orders(true);
  if (local && page === "account") orders();
  if (page === "index" || page === "collection")
    el.insertAdjacentHTML(
      "beforeend",
      '<button class="assistant" data-act="finder" aria-label="Find my gear">' +
        I("sparkles") +
        "</button>",
    );
  refresh()
    .then(() => {
      if (page === "cart") bagView();
      if (local && page === "checkout") checkout();
    })
    .catch((e) => notify(e.message));
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) location.reload();
  });
})();
