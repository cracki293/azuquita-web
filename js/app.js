const $ = s => document.querySelector(s);
const el = (tag, props = {}, ...hijos) => { const n = Object.assign(document.createElement(tag), props); n.append(...hijos); return n; };
const pesos = n => "$" + n.toLocaleString("es-MX");

const items = {};
for (const [cat, lista] of Object.entries(MENU))
  for (const [nombre, precio, m = ""] of lista)
    items[cat + "|" + nombre] = { cat, nombre, precio, rappi: m.includes("r"), agotado: m.includes("x") };

// Solo se guardan cantidades: los precios siempre salen del menú.
let carro = {};
try {
  for (const [id, q] of Object.entries(JSON.parse(localStorage.getItem("azq")) || {}))
    if (items[id] && !items[id].agotado && q > 0) carro[id] = Math.min(20, Math.floor(q));
} catch {}

let activa = Object.keys(MENU)[0];
function pintarMenu() {
  $("#filtros").replaceChildren(...Object.keys(MENU).map(c => {
    const b = el("button", { textContent: c, onclick: () => { activa = c; pintarMenu(); } });
    b.setAttribute("aria-pressed", c === activa);
    return b;
  }));
  $("#productos").replaceChildren(...Object.entries(items).filter(([, p]) => p.cat === activa).map(([id, p]) =>
    el("article", { className: "prod" },
      el("figure", { className: "foto", textContent: "Foto pendiente" }),
      el("div", {},
        el("h3", { textContent: p.nombre }),
        el("span", { className: "precio" }, pesos(p.precio), el("small", { textContent: p.rappi ? " Rappi" : "" })),
        el("button", { className: "btn", disabled: p.agotado, textContent: p.agotado ? "Agotado" : "Agregar", onclick: () => cambiar(id, 1) })))));
}

function cambiar(id, d) {
  const q = Math.min(20, (carro[id] || 0) + d);
  if (q > 0) carro[id] = q; else delete carro[id];
  try { localStorage.setItem("azq", JSON.stringify(carro)); } catch {}
  pintarCarro();
}

const total = () => Object.entries(carro).reduce((s, [id, q]) => s + items[id].precio * q, 0);

function pintarCarro() {
  const filas = Object.entries(carro);
  $("#lineas").replaceChildren(...(filas.length ? filas.map(([id, q]) =>
    el("li", {},
      el("span", { textContent: `${items[id].nombre} · ${pesos(items[id].precio * q)}` }),
      el("button", { type: "button", textContent: "−", ariaLabel: "Quitar uno", onclick: () => cambiar(id, -1) }),
      el("span", { textContent: q }),
      el("button", { type: "button", textContent: "+", ariaLabel: "Agregar uno", onclick: () => cambiar(id, 1) })))
    : [el("li", { textContent: "Tu pedido está vacío. Elige algo del menú." })]));
  $("#total").textContent = pesos(total());
  $("#pedido .btn").disabled = !filas.length;
  const n = filas.reduce((s, [, q]) => s + q, 0);
  $("#flotante").hidden = !n;
  $("#flotante").textContent = `Ver pedido (${n}) · ${pesos(total())}`;
}

const f = $("#pedido");
document.querySelectorAll("[data-abrir]").forEach(b => b.onclick = () => $("#carrito").showModal());
$("#cerrar").onclick = () => $("#carrito").close();
f.entrega.onchange = () => {
  const dom = f.entrega.selectedIndex === 1;
  $("#dir").hidden = !dom;
  f.direccion.required = dom;
};
f.onsubmit = e => {
  e.preventDefault();
  if (!Object.keys(carro).length) return;
  const lineas = Object.entries(carro).map(([id, q]) => `• ${q} × ${items[id].nombre} (${items[id].cat}), ${pesos(items[id].precio)} c/u = ${pesos(items[id].precio * q)}`);
  const msg = ["Hola Azuquita, quiero solicitar este pedido:", `Nombre: ${f.nombre.value.trim()}`, "", ...lineas, "",
    `Subtotal: ${pesos(total())}`, `Entrega: ${f.entrega.value}`,
    f.direccion.required ? `Dirección: ${f.direccion.value.trim()}` : "",
    f.notas.value.trim() ? `Indicaciones: ${f.notas.value.trim()}` : "",
    `Total estimado: ${pesos(total())} (sin envío)`, "Quedo en espera de confirmación."]
    .filter((l, i, a) => l || a[i - 1]).join("\n");
  window.open(`https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
};
if (!NEGOCIO.whatsapp) $("#legal").textContent += " Modo demostración: tú eliges a quién enviar el mensaje.";

const hoy = new Date().toLocaleDateString("en-CA");
const vigentes = PROMOS.filter(p => !p.hasta || p.hasta >= hoy);
if (vigentes.length) {
  $("#promos").hidden = false;
  $("#lista-promos").append(...vigentes.map(p => el("article", { className: "prod" }, el("div", {}, el("h3", { textContent: p.titulo }), el("p", { textContent: p.detalle })))));
}

pintarMenu();
pintarCarro();
