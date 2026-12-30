// EDITA AQUÍ precios, productos y promociones.
// Formato: [nombre, precio, marcas]  marcas: "r" = precio de Rappi, "x" = agotado
const NEGOCIO = {
  // Número de WhatsApp CONFIRMADO, con lada país y sin signos (52...).
  // Vacío = modo demostración: quien envía elige el contacto.
  whatsapp: ""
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
