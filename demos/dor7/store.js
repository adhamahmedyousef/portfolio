const $ = (q) => document.querySelector(q),
  icon = (n) => icons[n],
  fmt = (n) => "EGP " + n.toLocaleString("en-US"),
  sizes = ["XS", "S", "M", "L", "XL"];
const items = [
  [
    "Track Jersey",
    "Women",
    "Cherry",
    "Boxy mesh jersey with contrast stripes and a relaxed V-neck.",
    890,
    0,
    "Tops",
  ],
  [
    "District Denim Jacket",
    "Men",
    "Indigo",
    "Heavy washed denim, dropped shoulders and a roomy cut for layering.",
    1890,
    0,
    "Denim",
  ],
  [
    "Skyline Wide Jeans",
    "Women",
    "Light blue",
    "High rise, loose through the leg with a wide hem.",
    1390,
    1690,
    "Denim",
  ],
  [
    "Utility Cargo Pants",
    "Men",
    "Charcoal",
    "Wide leg trousers with side pockets and a washed finish.",
    1490,
    0,
    "Bottoms",
  ],
  [
    "Studio Zip Jacket",
    "Women",
    "Ivory",
    "Cropped cotton jacket with a stand collar and gathered cuffs.",
    1290,
    0,
    "Tops",
  ],
  [
    "Club Polo",
    "Men",
    "Forest",
    "Contrast collar, ribbed cuffs and a relaxed fit.",
    790,
    990,
    "Tops",
  ],
].map(([name, gender, color, desc, price, old, cat], id) => ({
  name,
  gender,
  color,
  desc,
  price,
  old,
  cat,
  id,
}));
let category = "All",
  selected = "",
  current = 0;
const state = JSON.parse(
    localStorage.getItem("dor7-v1") || '{"bag":[],"saved":[],"orders":[]}',
  ),
  panel = $("#panel");
const total = () =>
    state.bag.reduce((a, b) => a + b.qty * items[b.id].price, 0),
  shipping = () => (total() >= 2500 ? 0 : 75);
const button = (a, t, cls = "") =>
  '<button class="' + cls + '" data-a="' + a + '">' + t + "</button>";
const thumb = (p) =>
  '<img src="assets/' + p.id + '.webp" alt="' + p.color + " " + p.name + '">';
const price = (p) =>
  fmt(p.price) + (p.old ? " <del>" + fmt(p.old) + "</del>" : "");
const guide =
  '<p class="muted">Body measurements in cm. For a roomier fit, choose the larger size between two sizes.</p><table><thead><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Hip</th></tr></thead><tbody>' +
  sizes
    .map(
      (s, i) =>
        "<tr><td>" +
        s +
        "</td>" +
        [84, 66, 90]
          .map((n) => "<td>" + (n + 6 * i) + "–" + (n + 6 * i + 5) + "</td>")
          .join("") +
        "</tr>",
    )
    .join("") +
  "</tbody></table>";
const policies =
  "<p>Delivery across Egypt within 3 to 5 business days. Shipping costs EGP 75 and is free from EGP 2,500.</p><p>Unworn items with tags can be returned within 14 days of delivery.</p><small>Concept store. All policies and orders are simulated.</small>";
document
  .querySelectorAll("[data-i]")
  .forEach((el) => (el.innerHTML = icon(el.dataset.i)));
function update() {
  localStorage.setItem("dor7-v1", JSON.stringify(state));
  $("#count").textContent = state.bag.reduce((a, b) => a + b.qty, 0);
  $("#savedCount").textContent = state.saved.length || "";
  $("#heading").textContent = category === "All" ? "New in" : category;
  $("#filters").innerHTML = ["All", "Women", "Men", "Denim", "Sale"]
    .map((k) => button("filter:" + k, k, category === k ? "on" : ""))
    .join("");
  let list = items.filter(
    (p) =>
      category === "All" ||
      p.gender === category ||
      p.cat === category ||
      (category === "Sale" && p.old),
  );
  if ($("#sort").value !== "new")
    list.sort(
      (a, b) => (a.price - b.price) * ($("#sort").value === "asc" ? 1 : -1),
    );
  $("#grid").innerHTML = list
    .map(
      (p) =>
        '<article><div class="photo">' +
        button("open:" + p.id, thumb(p)) +
        (p.old
          ? '<span class="tag">Save ' +
            Math.round((1 - p.price / p.old) * 100) +
            "%</span>"
          : "") +
        '<button class="heart ' +
        (state.saved.includes(p.id) ? "picked" : "") +
        '" data-a="heart:' +
        p.id +
        '" aria-label="Save ' +
        p.name +
        '" aria-pressed="' +
        state.saved.includes(p.id) +
        '">' +
        icon("heart") +
        '</button><button class="quick" data-a="open:' +
        p.id +
        '" aria-label="Quick shop ' +
        p.name +
        '">' +
        icon("plus") +
        "</button></div><h3>" +
        button("open:" + p.id, p.name) +
        "</h3><p>" +
        price(p) +
        "</p></article>",
    )
    .join("");
}
function show(title, html) {
  panel.innerHTML =
    '<div class="row"><h2 id="dialogTitle">' +
    title +
    '</h2><button data-a="close" aria-label="Close">' +
    icon("x") +
    "</button></div>" +
    html;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
}
const links = (arr) =>
  arr
    .map(
      (p) =>
        '<button class="line" data-a="open:' +
        p.id +
        '">' +
        thumb(p) +
        "<span>" +
        p.name +
        "<small>" +
        price(p) +
        "</small></span>" +
        icon("chevron-right") +
        "</button>",
    )
    .join("");
function detail(id) {
  current = id;
  selected = "";
  let p = items[id];
  show(
    p.name,
    '<div class="photo">' +
      thumb(p).replace("<img", '<img class="detail"') +
      "</div><p>" +
      price(p) +
      " · " +
      p.color +
      '</p><p class="muted">' +
      p.desc +
      '</p><div class="row">Select size <button class="guide" data-a="measure">Size guide</button></div><div class="sizes">' +
      sizes.map((s) => button("size:" + s, s)).join("") +
      '</div><button data-a="add" id="add" disabled class="action">Select a size</button><details><summary>Delivery & returns</summary>' +
      policies +
      "</details>",
  );
}
function bag() {
  show(
    "Your bag",
    !state.bag.length
      ? "<p>Your bag is empty.</p>" +
          button("filter:All", "Browse new arrivals", "action")
      : state.bag
          .map(
            ({ id, size, qty }, i) =>
              '<div class="line">' +
              thumb(items[id]) +
              "<span>" +
              items[id].name +
              "<small>" +
              size +
              " · " +
              fmt(items[id].price * qty) +
              '</small><div class="actions"><button aria-label="Decrease" data-a="less:' +
              i +
              '">' +
              icon("minus") +
              "</button>" +
              qty +
              '<button aria-label="Increase" data-a="more:' +
              i +
              '">' +
              icon("plus") +
              '</button><button aria-label="Remove" data-a="remove:' +
              i +
              '">' +
              icon("trash-2") +
              "</button></div></span></div>",
          )
          .join("") +
          '<p class="muted">' +
          (shipping()
            ? fmt(2500 - total()) + " more for free delivery."
            : "You have free delivery.") +
          "</p>" +
          bill() +
          button("checkout", "Checkout", "action"),
  );
}
const bill = () =>
  '<p class="row">Shipping <b>' +
  (shipping() ? fmt(shipping()) : "Free") +
  '</b></p><div class="total">Total <b>' +
  fmt(total() + shipping()) +
  "</b></div>";
const receipt = (o) =>
  "<p>Demo order #" +
  o.number +
  " · Confirmed</p>" +
  o.bag
    .map(
      (b) =>
        '<div class="line">' +
        thumb(items[b.id]) +
        "<span>" +
        items[b.id].name +
        " · " +
        b.size +
        " × " +
        b.qty +
        "</span></div>",
    )
    .join("") +
  '<div class="total">Total with shipping <b>' +
  fmt(o.cost) +
  "</b></div>";
$("#sort").onchange = update;
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-a]");
  if (!el) return;
  const [a, k] = el.dataset.a.split(":"),
    id = Number(k);
  switch (a) {
    case "menu":
      show(
        "Shop",
        ["All", "Women", "Men", "Denim", "Sale"]
          .map((n) =>
            button("filter:" + n, n === "All" ? "New in" : n, "navitem"),
          )
          .join("") + button("orders", "My orders", "navitem"),
      );
      break;
    case "close":
      panel.close();
      break;
    case "filter":
      category = k;
      panel.close();
      update();
      $("#catalog").scrollIntoView();
      break;
    case "open":
      detail(id);
      break;
    case "measure":
      show(
        "Size guide",
        guide +
          button("open:" + current, "Back to " + items[current].name, "action"),
      );
      break;
    case "guide":
      show("Size guide", guide);
      break;
    case "shipping":
      show("Delivery & returns", policies);
      break;
    case "look":
      show(
        "Shop the look",
        '<img src="assets/city.webp" alt="Rooftop collection"><p>Off Duty · Cairo rooftop series</p>' +
          items
            .slice(0, 2)
            .map(
              (p) =>
                links([p]) +
                '<div class="sizes">' +
                sizes.map((sz) => button("pair:" + p.id + sz, sz)).join("") +
                "</div>",
            )
            .join("") +
          '<button disabled class="action" data-a="both">Select both sizes</button>',
      );
      break;
    case "pair": {
      el.parentElement.querySelectorAll("button").forEach((x) => {
        x.classList.toggle("on", x === el);
        x.setAttribute("aria-pressed", x === el);
      });
      if (panel.querySelectorAll(".sizes .on").length === 2) {
        const both = panel.querySelector('[data-a="both"]');
        both.disabled = false;
        both.textContent =
          "Add both to bag · " + fmt(items[0].price + items[1].price);
      }
      break;
    }
    case "both": {
      const chosen = [...panel.querySelectorAll(".sizes .on")];
      if (chosen.length !== 2) return;
      chosen.forEach((btn, id) => insert(id, btn.textContent));
      update();
      bag();
      break;
    }
    case "heart":
      state.saved = state.saved.includes(id)
        ? state.saved.filter((x) => x !== id)
        : [...state.saved, id];
      update();
      break;
    case "saved":
      show(
        "Wishlist",
        links(state.saved.map((i) => items[i])) ||
          "<p>Save a style with the heart on its photo.</p>",
      );
      break;
    case "search":
      show(
        "Search",
        '<input type="search" id="query" aria-label="Search products" placeholder="Search denim, polo, cargo…"><div id="matches">' +
          links(items) +
          "</div>",
      );
      $("#query").oninput = (e) =>
        ($("#matches").innerHTML =
          links(
            items.filter((p) =>
              [p.gender, p.name, p.color, p.cat]
                .join(" ")
                .toLowerCase()
                .includes(e.target.value.trim().toLowerCase()),
            ),
          ) || "<p>No matches. Try a different style or color.</p>");
      $("#query").focus();
      break;
    case "size":
      selected = k;
      document.querySelectorAll(".sizes button").forEach((btn) => {
        btn.classList.toggle("on", btn === el);
        btn.setAttribute("aria-pressed", btn === el);
      });
      $("#add").disabled = false;
      $("#add").textContent = "Add to bag · " + fmt(items[current].price);
      break;
    case "add":
      if (!selected) return;
      insert(current, selected);
      update();
      bag();
      break;
    case "less":
    case "more":
    case "remove":
      let row = state.bag[id];
      row.qty += a === "more" ? 1 : -1;
      if (a === "remove" || row.qty < 1) state.bag.splice(id, 1);
      update();
      bag();
      break;
    case "bag":
      bag();
      break;
    case "orders":
      show(
        "My orders",
        state.orders.map(receipt).join("") ||
          "<p>No demo orders on this device yet.</p>",
      );
      break;
    case "checkout":
      show(
        "Checkout",
        '<p>Demo checkout. No payment or shipment will be made.</p><form><label>Delivery area<select required><option value="">Choose a city</option><option>Cairo</option><option>Giza</option><option>Alexandria</option><option>Other city in Egypt</option></select></label><p>Cash on delivery · Simulation</p>' +
          bill() +
          '<button class="action">Place demo order</button></form>' +
          button("bag", "Back to bag", "navitem"),
      );
      panel.querySelector("form").onsubmit = (event) => {
        event.preventDefault();
        if (!state.bag.length) return;
        let order = {
          number: 7001 + state.orders.length,
          bag: state.bag,
          cost: total() + shipping(),
        };
        state.orders.unshift(order);
        state.bag = [];
        update();
        show(
          "Order confirmed",
          receipt(order) +
            "<small>This demo is stored on this device only.</small>" +
            button("filter:All", "Continue shopping", "action"),
        );
      };
      break;
  }
});
update();

function insert(id, size) {
  const found = state.bag.find((b) => b.id === id && b.size === size);
  if (found) found.qty++;
  else state.bag.push({ id, size, qty: 1 });
}
