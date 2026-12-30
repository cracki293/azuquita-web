const $ = s => document.querySelector(s);
const el = (t, p = {}, ...h) => { const n = Object.assign(document.createElement(t), p); n.append(...h); return n; };
const pesos = n => "$" + Number(n).toLocaleString("es-MX");
const CONFIG = { whatsapp: "529997390387", telefono: "+52 999 739 0387", horario: "Martes a domingo, 4:00 a 10:00 p. m. Lunes cerrado." };
const semilla = () => ({ config: { ...CONFIG, ...NEGOCIO }, promos: PROMOS, productos: Object.entries(MENU).flatMap(([c, l]) => l.map(([n, p, m = "", f = ""]) => ({ c, n, p, r: m.includes("r"), x: m.includes("x"), f }))) });
document.head.append(el("link", { rel: "stylesheet", href: "css/animado.css" }));

const COLORES = [["straw|fresa|cheese","#e8788f"],["mango","#f2a33a"],["oreo|brown|choco|ferrero|avellana","#5a3a2e"],["caramel|kakaw|chai|horchata","#c98f55"],["coco|vanil|leche|crema","#e6cfa5"],["infusi|kombucha|coca-cola","#a8455a"],["agua","#a9d3e0"]];
function arte(p) {
  const c = COLORES.find(([k]) => new RegExp(k).test(p.n.toLowerCase()))?.[1] || "#795C4C";
  let d;
  if (/pasta|baguette|combo/i.test(p.c)) d = `<ellipse cx="60" cy="68" rx="52" ry="28" fill="#fff"/><ellipse cx="60" cy="64" rx="34" ry="18" fill="#e3b04b"/><circle cx="48" cy="60" r="8" fill="#b9503c"/><circle cx="72" cy="66" r="7" fill="#b9503c"/><path d="M62 52q14-16 22-4q-12 12-22 4" fill="#6F866B"/>`;
  else if (/postre|extra/i.test(p.c)) d = `<path d="M22 52L90 34v46L22 90z" fill="${c}"/><path d="M22 52L90 34l8 14-70 16z" fill="#fff3e2"/><circle cx="70" cy="32" r="9" fill="#d9536f"/>`;
  else if (/caliente|té/i.test(p.c)) d = `<path class="vapor" d="M46 36q-9-10 0-20M62 36q-9-10 0-20M78 36q-9-10 0-20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="90" cy="62" r="13" fill="none" stroke="#fff" stroke-width="7"/><path d="M32 46h58v20a29 29 0 0 1-58 0z" fill="#fff"/><ellipse cx="61" cy="47" rx="26" ry="6" fill="${c}"/><ellipse cx="61" cy="98" rx="42" ry="6" fill="#fff"/>`;
  else d = `<path d="M68 40L84 6" stroke="#6F866B" stroke-width="6" stroke-linecap="round"/><path d="M32 30h56l-8 72H40z" fill="#fff" opacity=".85"/><path d="M36 44h48l-6 54H42z" fill="${c}"/><rect x="45" y="50" width="13" height="13" rx="3" fill="#fff" opacity=".5"/><rect x="62" y="66" width="13" height="13" rx="3" fill="#fff" opacity=".5"/>`;
  return el("div", { className: "dibujo", innerHTML: `<svg class="arte" viewBox="0 0 120 110" aria-hidden="true">${d}</svg>` });
}
const imagen = p => p.f ? el("img", { src: p.f, alt: p.n, loading: "lazy", onerror() { this.replaceWith(arte(p)); } }) : arte(p);

let datos, cfg, items = {}, carro = {}, activa;
function pintarMenu() {
  $("#filtros").replaceChildren(...[...new Set(datos.productos.map(p => p.c))].map(c => {
    const b = el("button", { textContent: c, onclick: () => { activa = c; pintarMenu(); } });
    b.setAttribute("aria-pressed", c === activa);
    return b;
  }));
  $("#productos").replaceChildren(...Object.entries(items).filter(([, p]) => p.c === activa).map(([id, p]) =>
    el("article", { className: "prod" },
      el("figure", { className: "foto" }, imagen(p)),
      el("div", {},
        el("h3", { textContent: p.n }),
        el("p", { className: "nota", textContent: p.d || "" }),
        el("span", { className: "precio" }, pesos(p.p), el("small", { textContent: p.r ? " Rappi" : "" })),
        el("button", { className: "btn", disabled: !!p.x, textContent: p.x ? "Agotado" : "Agregar", onclick: () => cambiar(id, 1) })))));
}
function cambiar(id, d) {
  const q = Math.min(20, (carro[id] || 0) + d);
  if (q > 0) carro[id] = q; else delete carro[id];
  try { localStorage.setItem("azq", JSON.stringify(carro)); } catch {}
  pintarCarro();
}
const total = () => Object.entries(carro).reduce((s, [id, q]) => s + items[id].p * q, 0);
function pintarCarro() {
  const filas = Object.entries(carro);
  const boton = (t, a, id, d) => el("button", { type: "button", textContent: t, ariaLabel: a, onclick: () => cambiar(id, d) });
  $("#lineas").replaceChildren(...(filas.length ? filas.map(([id, q]) =>
    el("li", {}, el("span", { textContent: `${items[id].n} · ${pesos(items[id].p * q)}` }), boton("−", "Quitar uno", id, -1), el("span", { textContent: q }), boton("+", "Agregar uno", id, 1)))
    : [el("li", { textContent: "Tu pedido está vacío. Elige algo del menú." })]));
  $("#total").textContent = pesos(total());
  $("#pedido .btn").disabled = !filas.length;
  const n = filas.reduce((s, [, q]) => s + q, 0);
  $("#flotante").hidden = !n;
  $("#flotante").textContent = `Ver pedido (${n}) · ${pesos(total())}`;
}

function iniciar() {
  cfg = { ...CONFIG, ...datos.config };
  for (const p of datos.productos) items[p.c + "|" + p.n] = p;
  activa = datos.productos[0]?.c;
  try {
    for (const [id, q] of Object.entries(JSON.parse(localStorage.getItem("azq")) || {}))
      if (items[id] && !items[id].x && q > 0) carro[id] = Math.min(20, Math.floor(q));
  } catch {}
  document.querySelectorAll('a[href^="tel:"]').forEach(a => { a.href = "tel:" + cfg.telefono.replace(/\s/g, ""); a.textContent = cfg.telefono; });
  document.querySelectorAll('a[href*="wa.me/message"]').forEach(a => a.href = "https://wa.me/" + cfg.whatsapp);
  $("#visitanos strong").parentElement.textContent = cfg.horario;
  $(".hero .foto").replaceChildren(arte({ n: "Cappuccino", c: "caliente" }));
  $(".hero").after(el("div", { className: "cinta", ariaHidden: "true" }, el("span", { textContent: "Café, mucho rosa & plantitas ✿ ".repeat(12) })));
  const f = $("#pedido"), c = f.elements;
  document.querySelectorAll("[data-abrir]").forEach(b => b.onclick = () => $("#carrito").showModal());
  $("#cerrar").onclick = () => $("#carrito").close();
  f.onsubmit = e => {
    e.preventDefault();
    if (!Object.keys(carro).length) return;
    const msg = ["Hola Azuquita, quiero hacer este pedido:", `Nombre: ${c.nombre.value.trim()}`,
      ...Object.entries(carro).map(([id, q]) => `• ${q} × ${items[id].n} (${items[id].c}) = ${pesos(items[id].p * q)}`),
      `Total estimado: ${pesos(total())} (recoger en el local; confirmar disponibilidad y total)` ,
      c.notas.value.trim() && `Indicaciones: ${c.notas.value.trim()}`, "Quedo en espera de confirmación."].filter(Boolean).join("\n");
    if (!/^52\\d{10}$/.test(String(cfg.whatsapp || ""))) { alert("El WhatsApp de pedidos no está configurado correctamente. Contacta directamente al establecimiento."); return; }
    window.open(`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };
  const hoy = new Date().toLocaleDateString("en-CA");
  const promos = (datos.promos || []).filter(p => !p.hasta || p.hasta >= hoy);
  if (promos.length) {
    $("#promos").hidden = false;
    $("#lista-promos").append(...promos.map(p => el("article", { className: "prod" }, el("div", {}, el("h3", { textContent: p.titulo }), el("p", { textContent: p.detalle || "" })))));
  }
  pintarMenu();
  pintarCarro();
  const ojo = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("si")));
  document.querySelectorAll("main section:not(.hero)").forEach(s => { s.classList.add("ver"); ojo.observe(s); });
}
(async () => {
  try { const r = await fetch("data/menu.json", { cache: "no-store" }); datos = r.ok ? await r.json() : semilla(); }
  catch { datos = semilla(); }
  iniciar();
})();
