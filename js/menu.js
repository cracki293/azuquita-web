// EDITA AQUÍ precios, productos y promociones.
// Formato: [nombre, precio, marcas]  marcas: "r" = precio de Rappi, "x" = agotado
const NEGOCIO = {
  // Número de WhatsApp CONFIRMADO, con lada país y sin signos (52...).
  // Vacío = modo demostración: quien envía elige el contacto.
  whatsapp: "529997390387"
};

// Solo promociones vigentes: {titulo, detalle, hasta:"AAAA-MM-DD"}
const PROMOS = [];

const MENU = {
  "Café caliente": [["Cappuccino",109,"r"],["Latte",112,"r"],["Vanilla Latte",112,"r"],["Kakaw Cappuccino",112,"r"]],
  "Bebidas frías": [["Iced Latte Horchata Yaxkukul",90],["Iced Latte Strawberry",88],["Iced Latte Caramel",88],["Iced Latte Chai",88],["Iced Latte Vanilla",85],["Iced Latte",80],["Kakaw on the Rocks",88],["Strawberry Basil Iced Coffee",75],["Iced Cappuccino",70],["Iced Americano",62],["Kimiya Kombucha",72],["Horchata Yaxkukul 330 ml",48],["Coca-Cola 355 ml",45],["Coca-Cola Zero 235 ml",30],["Agua purificada 330 ml",20]],
  "Frappés": [["Ferrero",110],["Choco-brownie",100],["Oreo",96],["Horchata Yaxkukul con café",94],["Crema de avellanas",92],["Kakaw",88],["Chai",78],["Caramelo",78],["Cappuccino",75]],
  "Smoothies": [["Strawberry Colada",90],["Coco con leche",85],["Mango con chamoy",85]],
  "Tés e infusiones": [["Infusión frutal (caliente o fría)",78]],
  "Pastas": [["Fettuccine Bolognese",224,"r"],["Fettuccine Choripotle",208,"r"],["Fettuccine Four Cheese",208,"r"],["Fettuccine House",208,"r"],["Fettuccine Pesto Cream",196,"r"]],
  "Baguettes": [["Choristorra",263,"r"],["Chili",231,"r"],["Jamón y queso",207,"r"]],
  "Postres": [["Cheesecake Chocofresa",86,"r"],["Brownie",53,"r"]],
  "Extras": [["Trozos de brownie",25],["Crema de avellanas",20],["Crema batida",20],["Shot de espresso",20],["Leche extra",15],["Leche vegetal",15]],
  "Combos": [["Combo 4 Bocados",498,"r"],["Dúo Ajo-Pesto",245,"r"]]
};


// Ilustraciones originales SVG por producto; provisionales, no fotos documentales.
function fotoProducto(nombre, categoria) {
  const n=nombre.toLowerCase();
  const comida=/pasta|baguette|combo/.test(categoria.toLowerCase());
  const postre=/postre|extra/.test(categoria.toLowerCase());
  const caliente=/caliente|té|infusiones/.test(categoria.toLowerCase())||/cappuccino|latte$/.test(n);
  const color=/fresa|strawberry|cheese/.test(n)?"#d9798c":/mango/.test(n)?"#e9a344":/oreo|brownie|choco|ferrero|kakaw/.test(n)?"#694536":/caramel|chai|horchata/.test(n)?"#bd8955":/coco|vainilla|leche|crema/.test(n)?"#dfc69c":"#9a684f";
  let art=comida
   ? '<ellipse cx="160" cy="172" rx="120" ry="48" fill="#fffaf3"/><ellipse cx="160" cy="160" rx="82" ry="30" fill="#d7a65c"/><path d="M95 160q55-65 112 0q-55 54-112 0" fill="#78916e"/><circle cx="137" cy="150" r="10" fill="#c66b55"/><circle cx="180" cy="169" r="9" fill="#c66b55"/>'
   : postre
   ? '<path d="M70 150l170-54v100L70 226z" fill="'+color+'"/><path d="M70 150l170-54 20 24-180 58z" fill="#fff2df"/><circle cx="193" cy="101" r="17" fill="#d9798c"/>'
   : caliente
   ? '<ellipse cx="145" cy="220" rx="112" ry="17" fill="#fffaf3"/><path d="M65 100h165v65a82 82 0 0 1-165 0z" fill="#fffaf3"/><ellipse cx="147" cy="101" rx="82" ry="19" fill="'+color+'"/><path d="M230 120q70-8 52 49q-10 30-52 23" fill="none" stroke="#fffaf3" stroke-width="18"/>'
   : '<path d="M115 42h38l-7 45" stroke="#71866a" stroke-width="8" stroke-linecap="round"/><path d="M72 82h145l-17 150H90z" fill="#fffaf3"/><path d="M82 111h125l-12 110H94z" fill="'+color+'"/><path d="M95 130q48 35 98 0" stroke="#fff" stroke-width="9" opacity=".5" fill="none"/><circle cx="124" cy="151" r="8" fill="#fff" opacity=".65"/>';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 280"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#f8dce2"/><stop offset="1" stop-color="#f5e9d9"/></linearGradient></defs><rect width="320" height="280" rx="24" fill="url(#bg)"/><circle cx="35" cy="35" r="54" fill="#fff" opacity=".24"/><circle cx="292" cy="245" r="65" fill="#fff" opacity=".2"/><ellipse cx="160" cy="235" rx="105" ry="14" fill="#795c4c" opacity=".15"/>'+art+'<path d="M24 246q26-30 47-5q-17 8-47 5" fill="#829477" opacity=".65"/><text x="160" y="265" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#624b40">AZUQUITA · CASA DE CAFÉ</text></svg>';
  return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
for(const [categoria,productos] of Object.entries(MENU)) productos.forEach(p=>p[3]=fotoProducto(p[0],categoria));
