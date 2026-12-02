"use strict";

const settings = window.LA_PERLA;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const storageKey = "la-perla-cart-v1";
const maxQuantity = 99;
const products = new Map(settings.products.map(product => [product.id, product]));
const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });
const cartDialog = $("#cart");
const checkout = $("#checkout");
const lightbox = $("#lightbox");
let activeCategory = "";
let slide = 0;
let toastTimer;

function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}

function button(label, className, action) {
  const element = node("button", className, label);
  element.type = "button";
  element.addEventListener("click", action);
  return element;
}

function image(src, alt) {
  const element = node("img");
  element.src = src;
  element.alt = alt;
  element.width = 768;
  element.height = 512;
  element.loading = "lazy";
  element.decoding = "async";
  return element;
}

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!Array.isArray(stored)) return new Map();
    return new Map(stored.filter(entry => {
      if (!Array.isArray(entry)) return false;
      const [id, quantity] = entry;
      return products.has(id) && products.get(id).available !== false &&
        Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity;
    }));
  } catch {
    return new Map();
  }
}

const cart = loadCart();

function changeCart(id, quantity) {
  if (quantity <= 0) cart.delete(id);
  else cart.set(id, Math.min(quantity, maxQuantity));
  try {
    localStorage.setItem(storageKey, JSON.stringify([...cart]));
  } catch {
    // The current order remains usable when local storage is blocked.
  }
  updateCount();
}

function updateCount() {
  const total = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  $("#count").textContent = total;
  $("[data-cart]").setAttribute("aria-label", `Carrito, ${total} ${total === 1 ? "producto" : "productos"}`);
}

function announce(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function quantityControl(product, initial, min, onChange) {
  let quantity = initial;
  const wrap = node("div", "qty");
  const value = node("span", "", quantity);
  value.setAttribute("aria-live", "polite");
  const minus = button("−", "", () => update(-1));
  const plus = button("+", "", () => update(1));
  minus.setAttribute("aria-label", `Disminuir cantidad de ${product.name}`);
  plus.setAttribute("aria-label", `Aumentar cantidad de ${product.name}`);
  wrap.append(minus, value, plus);

  function update(delta) {
    quantity += delta;
    value.textContent = quantity;
    sync();
    if (quantity > 0 && document.activeElement.disabled) {
      (delta < 0 ? plus : minus).focus();
    }
    onChange(quantity);
  }

  function sync() {
    minus.disabled = quantity <= min || product.available === false;
    plus.disabled = quantity >= maxQuantity || product.available === false;
  }

  sync();
  return wrap;
}

function hasPrice(product) {
  return Number.isFinite(product.price) && product.price >= 0;
}

function descriptionFor(product) {
  return [product.description, product.classic ? settings.classicToppings : ""].filter(Boolean).join(" ");
}

function addButton(product, getQuantity) {
  const add = button("Agregar al pedido", "btn primary", () => {
    const previous = cart.get(product.id) || 0;
    changeCart(product.id, previous + getQuantity());
    const added = cart.get(product.id) - previous;
    announce(added ? `Agregaste ${added} al pedido: ${product.name}.` : "Alcanzaste la cantidad máxima de este producto.");
  });
  add.setAttribute("aria-label", `Agregar al pedido: ${product.name}`);
  add.disabled = product.available === false;
  return add;
}

function priceLabel(product) {
  return hasPrice(product) ? `${money.format(product.price)} MXN` : "Precio por confirmar";
}

function availabilityLabel(product) {
  const status = product.available === false ? "No disponible" :
    product.available === true ? "Disponible" : "Disponibilidad a consultar";
  return node("span", product.available === false ? "status off" : "status", status);
}

function productCard(product) {
  const card = node("article", "product");
  const media = node("div", "product-media");
  if (product.image) {
    media.append(image(product.image, ""));
    if (product.tag) media.append(node("span", "tag", product.tag));
    card.append(media);
  }
  const body = node("div", "product-copy");
  const meta = node("div", "product-meta");
  meta.append(node("strong", "", priceLabel(product)), availabilityLabel(product));
  const actions = node("div", "product-actions");
  actions.append(addButton(product, () => 1));
  if (product.tag && !product.image) body.append(node("span", "tag inline-tag", product.tag));
  body.append(node("h3", "", product.name));
  const description = descriptionFor(product);
  if (description) body.append(node("p", "", description));
  body.append(meta, actions);
  card.append(body);
  return card;
}

function menuItem(product) {
  let selected = 1;
  const row = node("article", "menu-item");
  const heading = node("div", "menu-item-heading");
  const name = node("div", "menu-item-name");
  name.append(node("h4", "", product.name));
  if (product.tag) name.append(node("span", "tag inline-tag", product.tag));
  heading.append(name, node("strong", "menu-price", priceLabel(product)));
  row.append(heading);
  const description = descriptionFor(product);
  if (description) row.append(node("p", "menu-description", description));
  const actions = node("div", "menu-item-actions");
  actions.append(
    availabilityLabel(product),
    quantityControl(product, selected, 1, quantity => { selected = quantity; }),
    addButton(product, () => selected)
  );
  row.append(actions);
  return row;
}

function normalize(value) {
  return value.toLocaleLowerCase("es-MX").normalize("NFD").replace(/\p{M}/gu, "");
}

function renderMenu() {
  const term = normalize($("#search").value.trim());
  const matching = settings.products.filter(product =>
    (!activeCategory || product.category === activeCategory) &&
    normalize(`${product.name} ${descriptionFor(product)}`).includes(term)
  );
  const result = matching.length === 1 ? "1 producto" : `${matching.length} productos`;
  $("#results").textContent = matching.length ? result : "No encontramos productos con esa búsqueda.";
  const groups = [];
  for (const [key, label] of settings.categories) {
    const group = matching.filter(product => product.category === key);
    if (!group.length) continue;
    const section = node("section", "menu-category");
    const items = node("div", "menu-category-items");
    items.append(...group.map(menuItem));
    section.append(node("h3", "", label), items);
    groups.push(section);
  }
  $("#products").replaceChildren(...(groups.length ? groups :
    [node("p", "menu-empty", "No encontramos productos con esa búsqueda.")]));
}

function subtotalText() {
  let totalCents = 0;
  let pricedItems = 0;
  for (const [id, quantity] of cart) {
    const product = products.get(id);
    if (hasPrice(product)) {
      totalCents += Math.round(product.price * 100) * quantity;
      pricedItems += 1;
    }
  }
  if (!pricedItems) return "Subtotal: por confirmar";
  const label = pricedItems === cart.size ? "Subtotal" : "Subtotal parcial";
  const pending = pricedItems === cart.size ? "" : " (hay productos con precio por confirmar)";
  return `${label}: ${money.format(totalCents / 100)} MXN${pending}`;
}

function refreshCheckout() {
  checkout.hidden = cart.size === 0;
  $("#subtotal").textContent = subtotalText();
}

function renderCart(nextFocus = -1) {
  const rows = [];
  for (const [id, quantity] of cart) {
    const product = products.get(id);
    const row = node("div", "cart-row");
    const details = node("div");
    const price = node("p", "muted");
    const updatePrice = value => {
      price.textContent = hasPrice(product) ?
        `${money.format(Math.round(product.price * 100) * value / 100)} MXN` : "Precio por confirmar";
    };
    updatePrice(quantity);
    details.append(node("strong", "", product.name), price);

    const remove = () => {
      const index = [...cart.keys()].indexOf(id);
      changeCart(id, 0);
      renderCart(index);
    };
    const control = quantityControl(product, quantity, 0, value => {
      if (value === 0) {
        remove();
        return;
      }
      changeCart(id, value);
      updatePrice(value);
      refreshCheckout();
    });
    const removeButton = button("Eliminar", "remove", remove);
    removeButton.setAttribute("aria-label", `Eliminar ${product.name}`);
    row.append(details, control, removeButton);
    rows.push(row);
  }
  $("#cart-items").replaceChildren(...(rows.length ? rows : [node("p", "", "Tu pedido está vacío."), (() => {
    const link = node("a", "btn primary", "Ir al menú");
    link.href = "#menu";
    link.addEventListener("click", () => cartDialog.close());
    return link;
  })()]));
  refreshCheckout();
  if (nextFocus >= 0) {
    const buttons = $$(".remove", cartDialog);
    (buttons[Math.min(nextFocus, buttons.length - 1)] || $("#cart-items a")).focus();
  }
}

function openCart() {
  renderCart();
  if (!cartDialog.open) cartDialog.showModal();
}

function whatsappLink(message) {
  return `${settings.whatsapp}?text=${encodeURIComponent(message)}`;
}

checkout.addEventListener("submit", event => {
  event.preventDefault();
  if (!cart.size) return;
  const { customer, mode, notes } = checkout.elements;
  const name = customer.value.trim();
  if (!name) {
    customer.setCustomValidity("Escribe tu nombre para continuar.");
    customer.reportValidity();
    return;
  }
  const lines = [...cart].map(([id, quantity]) => {
    const product = products.get(id);
    const label = quantity === 1 ? product.singular || product.name : product.plural || product.name;
    return `- ${quantity} ${label}.`;
  });
  const message = [
    "Hola, Hamburguesas La Perla San Javier. Me gustaría realizar el siguiente pedido:",
    `🍔 Mi pedido:\n\n${lines.join("\n")}`,
    `${subtotalText()}.`,
    `Nombre: ${name}.\nModalidad: ${mode.value}.\nObservaciones: ${notes.value.trim() || "Sin observaciones"}.`,
    "¿Podrían confirmarme la disponibilidad y el tiempo de preparación?"
  ].join("\n\n");
  window.open(whatsappLink(message), "_blank", "noopener");
});
checkout.elements.customer.addEventListener("input", event => event.target.setCustomValidity(""));

for (const link of $$("[data-whatsapp]")) {
  link.href = whatsappLink("Hola, Hamburguesas La Perla San Javier. Me gustaría consultar su menú y realizar un pedido.");
}

$("[data-cart]").addEventListener("click", openCart);
for (const link of $$("[data-order]")) {
  link.addEventListener("click", event => {
    if (cart.size && !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) {
      event.preventDefault();
      openCart();
    }
  });
}

const navToggle = $(".nav-toggle");
const nav = $("#nav");
function toggleNav(open) {
  nav.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}
navToggle.addEventListener("click", () => toggleNav(!nav.classList.contains("open")));
nav.addEventListener("click", event => {
  if (event.target.closest("a")) toggleNav(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleNav(false);
    navToggle.focus();
  }
});

for (const dialog of $$("dialog")) {
  $("[data-close]", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

function showSlide(index) {
  slide = (index + settings.gallery.length) % settings.gallery.length;
  const entry = settings.gallery[slide];
  const photo = $("img", lightbox);
  photo.src = entry.image;
  photo.alt = entry.label;
  $("figcaption", lightbox).textContent = [entry.label, entry.illustrative ? "Imagen ilustrativa" : entry.credit]
    .filter(Boolean).join(" · ");
}

for (const [index, entry] of settings.gallery.entries()) {
  const preview = button("", "", () => {
    showSlide(index);
    lightbox.showModal();
  });
  preview.setAttribute("aria-label", `Ampliar fotografía: ${entry.label}`);
  preview.append(image(entry.image, ""));
  $("#gallery-grid").append(preview);
}
$("#illustration-note").hidden = !settings.gallery.some(entry => entry.illustrative);
for (const control of $$("[data-slide]", lightbox)) {
  control.hidden = settings.gallery.length < 2;
  control.addEventListener("click", () => showSlide(slide + Number(control.dataset.slide)));
}
lightbox.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(slide + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

const filterCategories = [["", "Todo el menú"], ...settings.categories.filter(([key]) =>
  settings.products.some(product => product.category === key))];
for (const [key, label] of filterCategories) {
  const filter = button(label, "", () => {
    activeCategory = key;
    for (const item of $$("#filters button")) {
      item.setAttribute("aria-pressed", String(item === filter));
    }
    renderMenu();
  });
  filter.setAttribute("aria-pressed", String(key === activeCategory));
  $("#filters").append(filter);
}

$("#search").addEventListener("input", renderMenu);
$("#favorites").replaceChildren(...settings.products.filter(product => product.featured).map(productCard));
$("#hours").textContent = settings.openingHours;
$("#promo-title").textContent = settings.promotion.title;
$("#promo-text").textContent = settings.promotion.text;
$("#year").textContent = new Date().getFullYear();
updateCount();
renderMenu();
