window.LA_PERLA = {
  whatsapp: "https://wa.me/527712210177",
  openingHours: "Apertura indicada a las 12:00 p. m.",
  promotion: {
    title: "¿Ya se te antojó?",
    text: "Tu próxima hamburguesa favorita te espera en La Perla. Disfrútala en nuestra sucursal o pide para llevar."
  },
  categories: [
    ["burgers", "Hamburguesas"],
    ["specials", "Especiales"],
    ["dogs", "Hot dogs"],
    ["sides", "Papas y complementos"],
    ["drinks", "Bebidas"],
    ["extras", "Extras"],
    ["combos", "Combos"]
  ],
  products: [
    { id: "sencilla", category: "burgers", name: "Hamburguesa sencilla", plural: "Hamburguesas sencillas", description: "Carne de res, tocino, jamón y quesos Oaxaca y americano.", image: "assets/burger.webp", price: 65, featured: true, classic: true },
    { id: "hawaiana", category: "burgers", name: "Hamburguesa hawaiana", description: "Piña en almíbar cocida, carne de res, tocino, jamón y quesos Oaxaca y americano.", price: 72, classic: true },
    { id: "doble", category: "burgers", name: "Hamburguesa doble", description: "Doble carne de res, salchicha, tocino, doble jamón y quesos Oaxaca y americano.", price: 90, classic: true },
    { id: "doble-hawaiana", category: "burgers", name: "Hamburguesa doble hawaiana", description: "Piña en almíbar cocida, doble carne de res, salchicha, tocino, doble jamón y quesos Oaxaca y americano.", price: 95, classic: true },
    { id: "king-kong", category: "burgers", name: "King Kong", description: "Piña en almíbar cocida, triple carne de res, salchicha, doble tocino, triple jamón y quesos Oaxaca y americano.", price: 105, classic: true, tag: "Destacado" },
    { id: "pollo", category: "burgers", name: "Hamburguesa de pollo", description: "Medallón de pollo marinado, tocino, doble jamón y quesos Oaxaca y americano.", price: 90, classic: true },

    { id: "arrachera", category: "specials", name: "Hamburguesa de arrachera", description: "Mayonesa de chile morita, cebolla caramelizada, quesos Oaxaca y americano, y verdura.", price: 110 },
    { id: "camaron", category: "specials", name: "Hamburguesa de camarón", description: "Camarón marinado, queso Oaxaca, tocino, cebolla morada frita, mayonesa de chile serrano y aguacate.", price: 118 },
    { id: "vegetariana", category: "specials", name: "Hamburguesa vegetariana", description: "Queso panela, germen de brócoli, champiñones con pimiento morrón y mayonesa de chile serrano.", price: 65 },
    { id: "doble-vegetariana", category: "specials", name: "Hamburguesa doble vegetariana", description: "Doble porción de queso panela, germen de brócoli, champiñones con pimiento morrón y mayonesa de chile serrano.", price: 85 },
    { id: "pulled-pork", category: "specials", name: "Pulled pork", description: "Pan brioche, mayonesa de la casa, pulled pork BBQ, arúgula, cebolla frita y queso gouda.", price: 158 },
    { id: "sirloin", category: "specials", name: "Hamburguesa de sirloin", description: "Pan brioche, mayonesa de la casa, 130 g de sirloin molido, mermelada de tocino, arúgula y queso gouda.", price: 178 },
    { id: "fried-chicken", category: "specials", name: "Fried chicken", description: "Pan brioche, cebolla encurtida, quesos cheddar y gouda, aderezo ranch chipotle, lechuga, tomate, tocino ahumado y pepino.", price: 160 },

    { id: "hot-dog", category: "dogs", name: "Hot dog sencillo", plural: "Hot dogs sencillos", description: "Salchicha de pavo, tocino, jamón, quesos Oaxaca y americano, mayonesa, cátsup, mostaza, jitomate, cebolla, jalapeño y aguacate.", image: "assets/hotdog.webp", price: 53, featured: true },
    { id: "chicago", category: "dogs", name: "Hot dog Chicago", plural: "Hot dogs Chicago", description: "Pan brioche, mayonesa de la casa, salchicha frankfurt, cebolla con pimientos salteados, tocino ahumado y costra de queso Oaxaca.", price: 65 },

    { id: "papas", category: "sides", name: "Papas La Perla · Orden", singular: "Orden de papas La Perla", plural: "Órdenes de papas La Perla", description: "Papas a la francesa con lemon pepper.", image: "assets/fries.webp", price: 70, featured: true, tag: "Destacado" },
    { id: "papas-media", category: "sides", name: "Papas La Perla · Media orden", singular: "Media orden de papas La Perla", plural: "Medias órdenes de papas La Perla", description: "Papas a la francesa con lemon pepper.", price: 45 },
    { id: "papas-gajo", category: "sides", name: "Papas gajo", description: "Papas gajo con paprika.", price: 77 },
    { id: "papas-tocino", category: "sides", name: "Papas con tocino", description: "Papas a la francesa con queso amarillo y crumble de tocino.", price: 87 },
    { id: "sincronizada", category: "sides", name: "Sincronizada", plural: "Sincronizadas", description: "Mayonesa de chipotle, jamón, quesos Oaxaca y americano, jitomate, cebolla, jalapeño y aguacate.", price: 70 },
    { id: "boneless", category: "sides", name: "Boneless", description: "8 piezas con bastones de zanahoria y apio. Indica en observaciones si prefieres salsa BBQ o búfalo. Aderezos blue cheese y ranch.", price: 110 },
    { id: "alitas", category: "sides", name: "Alitas", description: "8 piezas con bastones de zanahoria y apio. Indica en observaciones si prefieres salsa BBQ o búfalo. Aderezos blue cheese y ranch.", price: 135 },

    { id: "limonada-naranjada", category: "drinks", name: "Limonada o naranjada", description: "Indica tu elección en observaciones.", price: 70 },
    { id: "cerveza", category: "drinks", name: "Cerveza", plural: "Cervezas", price: 42 },
    { id: "clamato", category: "drinks", name: "Clamato", plural: "Clamatos", price: 20 },
    { id: "malteada", category: "drinks", name: "Malteada", plural: "Malteadas", description: "Elige chocolate o vainilla en observaciones.", price: 75 },
    { id: "agua", category: "drinks", name: "Agua", plural: "Aguas", price: 30 },
    { id: "refresco", category: "drinks", name: "Refresco", plural: "Refrescos", price: 35 },

    { id: "extra-proteina", category: "extras", name: "Extra de proteína", plural: "Extras de proteína", price: 20 },
    { id: "extra-random", category: "extras", name: "Extra random", plural: "Extras random", price: 10 },
    { id: "extra-salsas", category: "extras", name: "Extra de salsas", plural: "Extras de salsas", price: 30 }
  ],
  classicToppings: "Mayonesa, cátsup, mostaza, jitomate, cebolla, jalapeño y aguacate.",
  gallery: [
    { image: "assets/burger.webp", label: "Hamburguesa", illustrative: true },
    { image: "assets/hotdog-maps.webp", label: "Hot dog", credit: "Foto de Google Maps" },
    { image: "assets/fries.webp", label: "Papas fritas", illustrative: true },
    { image: "assets/combo.webp", label: "Hamburguesa con papas", illustrative: true }
  ]
};


