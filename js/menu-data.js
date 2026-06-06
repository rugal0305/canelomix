// =========================================================================
// CONFIGURACIÓN DE DATOS DEL NEGOCIO CANELO MIX
// =========================================================================
window.CONFIG = {
    // Nombre comercial del restaurante
    businessName: "Canelo Mix",
    
    // Celular WhatsApp para recibir pedidos (con indicativo de país, sin espacios ni símbolos)
    whatsappPhone: "573023241312", 
    
    // Teléfono para llamadas directas
    phoneCall: "+57 302 324 1312",
    
    // Correo de contacto
    email: "pedidos@canelomix.com",
    
    // Dirección física del local
    address: "Montería, Colombia",
    
    // Enlace de Google Maps
    googleMapsUrl: "https://maps.app.goo.gl/pTayiVyjPP9fgSLdA",
    
    // Horario de atención
    businessHours: "Todos los días, 4:00 p.m. - 12:00 a.m.",
    
    // Redes Sociales (Pon "" en las que no tengas para ocultar el botón)
    instagramUrl: "https://www.instagram.com/canelo_mix_comidas_rapidas?igsh=MXdnenpjOGZsbDhmaQ==",
    tiktokUrl: "",
    facebookUrl: "https://www.facebook.com/profile.php?id=100064162171765",
    youtubeUrl: "" // Oculto por defecto
};

// =========================================================================
// BASE DE DATOS DEL MENÚ COMPLETO DE CANELO MIX
// =========================================================================
window.menuData = {
    "Salchipapas": [
        { id: "s1", name: "Sencilla", price: 10000, desc: "Papas francesas, salchicha picada y salsas clásicas" },
        { id: "s2", name: "Especial", price: 17000, desc: "Jamón, pollo, gratinado" },
        { id: "s3", name: "Suizo sencilla", price: 14000, desc: "Con delicioso suizo, papas y salsas" },
        { id: "s4", name: "Suizo especial", price: 20000, desc: "Pollo, jamón, maíz, gratinado" },
        { id: "s5", name: "Ranchera sencilla", price: 14000, desc: "Con salchicha ranchera" },
        { id: "s6", name: "Ranchera especial", price: 20000, desc: "Pollo, jamón, maíz, gratinado" },
        { id: "s7", name: "Con todo", price: 25000, desc: "Suizo, chorizo, butifarra, ranchera, pollo, jamón, gratinado" },
        { id: "s8", name: "Canelo mix de la casa", price: 35000, desc: "Suizo, chorizo, ranchera, butifarra, carne de cerdo, patacón, pollo, jamón, tocineta, maíz, gratinado, peperoni" }
    ],
    "Choripapas": [
        { id: "ch1", name: "Sencilla", price: 13000, desc: "Chorizo picado con papas fritas y salsas" },
        { id: "ch2", name: "Especial", price: 20000, desc: "Con adición de queso gratinado y maíz" },
        { id: "ch3", name: "Chorizo y suizo", price: 14000, desc: "Mix de chorizo y suizo picado" },
        { id: "ch4", name: "Chorizo y ranchera", price: 14000, desc: "Chorizo y salchicha ranchera" },
        { id: "ch5", name: "Trifásico sencillo", price: 16000, desc: "Suizo, chorizo, ranchera" },
        { id: "ch6", name: "Trifásico especial", price: 22000, desc: "Pollo, jamón, suizo, chorizo, ranchera, maíz, gratinado" }
    ],
    "Suizos": [
        { id: "sz1", name: "Mini suizo", price: 10000, desc: "Porción individual del delicioso suizo" },
        { id: "sz2", name: "Mini suizo especial", price: 16000, desc: "Mini suizo gratinado con pollo" },
        { id: "sz3", name: "Suizo grande sencillo", price: 13000, desc: "El tradicional suizo en tamaño familiar" },
        { id: "sz4", name: "Suizo especial grande", price: 18000, desc: "Tradicional suizo gratinado especial" },
        { id: "sz5", name: "Trifásico sencillo", price: 15000, desc: "Suizo, chorizo, ranchera" },
        { id: "sz6", name: "Trifásico especial", price: 23000, desc: "Suizo, chorizo, ranchera, jamón, pollo, maíz, gratinado" },
        { id: "sz7", name: "Canelo mix de la casa", price: 30000, desc: "Suizo, pollo, jamón, carne de cerdo, tocineta, patacón, peperoni, gratinado, maíz" }
    ],
    "Patacones": [
        { id: "pt1", name: "Pollo", price: 13000, desc: "Patacón crujiente con pollo desmechado y salsas" },
        { id: "pt2", name: "Suizo y ranchera", price: 16000, desc: "Patacón con suizo y salchicha ranchera" },
        { id: "pt3", name: "Suizo", price: 13000, desc: "Patacón con suizo desmechado" },
        { id: "pt4", name: "Carne de cerdo y pechuga", price: 18000, desc: "Patacón con lomo de cerdo y pechuga de pollo" },
        { id: "pt5", name: "Chorizo", price: 10000, desc: "Patacón con delicioso chorizo picado" },
        { id: "pt6", name: "Suizo, chorizo, butifarra", price: 18000, desc: "Trío clásico sobre patacón crujiente" },
        { id: "pt7", name: "Remontado", price: 20000, desc: "Suizo, chorizo, butifarra, ranchera, pollo, tocineta, jamón, maíz, gratinado" },
        { id: "pt8", name: "Trifásico", price: 17000, desc: "Suizo, chorizo, ranchera sobre base de patacón" },
        { id: "pt9", name: "Ranchera", price: 14000, desc: "Patacón con salchicha ranchera" },
        { id: "pt10", name: "Suizo y chorizo", price: 16000, desc: "Patacón con mix de suizo y chorizo" },
        { id: "pt11", name: "Canelo mix de la casa", price: 25000, desc: "Suizo, chorizo, butifarra, ranchera, pollo, tocineta, jamón, carne de cerdo, gratinado, papa francesa" }
    ],
    "Hamburguesas": [
        { id: "h1", name: "Sencilla", price: 12000, desc: "Carne artesanal, pan, verdura y salsas" },
        { id: "h2", name: "Especial", price: 14000, desc: "Jamón, tocineta, carne de la casa" },
        { id: "h3", name: "Doble carne sencilla", price: 14000, desc: "Dos carnes artesanales, pan, verdura y salsas" },
        { id: "h4", name: "Doble carne especial", price: 18000, desc: "Jamón, tocineta, doble porción de carne" },
        { id: "h5", name: "De pollo sencilla", price: 12000, desc: "Pechuga de pollo fileteada, pan, verdura" },
        { id: "h6", name: "De pollo especial", price: 16000, desc: "Pechuga, jamón, tocineta, queso" },
        { id: "h7", name: "Con carne de cerdo sencilla", price: 10000, desc: "Lomo de cerdo, verduras y salsas" },
        { id: "h8", name: "Con carne de cerdo especial", price: 14000, desc: "Lomo de cerdo, jamón, tocineta, queso" },
        { id: "h9", name: "Mixta sencilla", price: 14000, desc: "Carne, pollo" },
        { id: "h10", name: "Mixta especial", price: 18000, desc: "Carne, pollo, jamón, tocineta" }
    ],
    "Perros": [
        { id: "p1", name: "Sencillo", price: 6000, desc: "Salchicha, papa picada, salsas" },
        { id: "p2", name: "Sencillo con jamón", price: 7000, desc: "Sencillo clásico con tajada de jamón" },
        { id: "p3", name: "Especial", price: 12000, desc: "Salchicha, jamón, queso gratinado, papa, salsas" },
        { id: "p4", name: "Perro suizo sencillo", price: 12000, desc: "Con embutido suizo" },
        { id: "p5", name: "Perro suizo especial", price: 17000, desc: "Pollo, jamón, tocineta, maíz" },
        { id: "p6", name: "Perro pollo sencillo", price: 10000, desc: "Perro con base de pollo desmechado" },
        { id: "p7", name: "Perro pollo especial", price: 15000, desc: "Pollo, jamón, tocineta, salsas" },
        { id: "p8", name: "Doble salchicha", price: 9000, desc: "Con dos salchichas americanas" },
        { id: "p9", name: "Doble salchicha especial", price: 14000, desc: "Dos salchichas, jamón, queso gratinado" },
        { id: "p10", name: "Ranchero sencillo", price: 10000, desc: "Salchicha ranchera, papitas, salsas" },
        { id: "p11", name: "Ranchero especial", price: 15000, desc: "Salchicha ranchera, jamón, queso fundido, tocineta" },
        { id: "p12", name: "Choriperro sencillo", price: 10000, desc: "Chorizo parrillero en pan de perro" },
        { id: "p13", name: "Choriperro especial", price: 14000, desc: "Chorizo parrillero, gratinado, tocineta, maíz" },
        { id: "p14", name: "Canelo mix de la casa", price: 20000, desc: "Pollo, jamón, tocineta, suizo, chorizo, ranchera, butifarra, papa francesa" }
    ],
    "Combos Canelo Mix": [
        { id: "c1", name: "Hamburguesa especial", price: 20000, desc: "Jamón, tocineta, papas, gaseosa" },
        { id: "c2", name: "Doble carne", price: 23000, desc: "Jamón, tocineta, papas, gaseosa" },
        { id: "c3", name: "Perro especial", price: 15000, desc: "Jamón, tocineta, papas, gaseosa" },
        { id: "c4", name: "Hamburguesa mixta especial", price: 23000, desc: "Jamón, tocineta, papas, pollo, carne, gaseosa" }
    ],
    "Jugos Naturales": [
        { id: "j1", name: "Mora, zapote, níspero", price: 5000, desc: "En agua o leche según preferencia" },
        { id: "j2", name: "Fresa, naranja, maracuyá", price: 6000, desc: "100% fruta natural bien fría" },
        { id: "j3", name: "Milo, lulo, banano", price: 8000, desc: "Batidos refrescantes premium" }
    ],
    "Pizzas": [
        { id: "pz1", name: "Jamón y queso", price: 14000, pricePersonal: 8000, desc: "Queso mozzarella y jamón premium" },
        { id: "pz2", name: "Hawaiana", price: 18000, pricePersonal: 10000, desc: "Piña calada, jamón, mozzarella" },
        { id: "pz3", name: "Pollo", price: 18000, pricePersonal: 10000, desc: "Pollo desmechado jugoso, salsa de la casa" },
        { id: "pz4", name: "Champiñones", price: 18000, pricePersonal: 13000, desc: "Champiñones frescos fileteados" },
        { id: "pz5", name: "Chorizo", price: 22000, pricePersonal: 14000, desc: "Chorizo parrillero tajado" },
        { id: "pz6", name: "Pollo y champiñones", price: 23000, pricePersonal: 15000, desc: "Pollo, champiñones, mozzarella" },
        { id: "pz7", name: "Suizo", price: 30000, pricePersonal: 15000, desc: "Delicioso embutido suizo" },
        { id: "pz8", name: "Trifásica", price: 26000, pricePersonal: 16000, desc: "Tres carnes seleccionadas" },
        { id: "pz9", name: "Peperoni", price: 34000, pricePersonal: 16000, desc: "Peperoni madurado premium" },
        { id: "pz10", name: "Remontada porción", price: 14000, singlePrice: true, desc: "Porción cargada remontada con papas" },
        { id: "pz11", name: "Mini remontada porción", price: 4000, singlePrice: true, desc: "Mini snack remontada" },
        { id: "pz12", name: "Doble queso", price: 22000, singlePrice: true, desc: "Borde de queso extra o adición" }
    ],
    "Salvajadas": [
        { id: "sl1", name: "Salvajada 1", price: 20000, desc: "Pollo, jamón, chorizo, butifarra, ranchera, suizo, gratinado, maíz, queso costeño" },
        { id: "sl2", name: "Salvajada 2", price: 25000, desc: "Suizo, ranchera, butifarra, chorizo de ternera, chorizo de pollo, maíz, gratinado, queso costeño" },
        { id: "sl3", name: "Salvajada 3", price: 30000, desc: "Suizo, ranchera, chorizo de ternera, chorizo de pollo, butifarra, pollo, jamón, tocineta, carne de cerdo, maíz, gratinado, patacones" },
        { id: "sl4", name: "Salvajada 4", price: 38000, desc: "Suizo, chorizo, ranchera, butifarra, carne de cerdo, chorizo de pollo, tocineta, jamón, peperoni, patacón, maíz, gratinado, queso costeño" },
        { id: "sl5", name: "Salvajada Grande Especial", price: 55000, desc: "Tamaño familiar con todas las carnes combinadas" },
        { id: "sl6", name: "Salvajada Grande Monumental", price: 70000, desc: "Extragrande para compartir en grupo" },
        { id: "sl7", name: "Salvajada Grande Canelo Mix", price: 100000, desc: "Megaporción de la casa con triple de ingredientes" }
    ],
    "Ensalada de Frutas y Helados": [
        { id: "e1", name: "Ensalada pequeña", price: 12000, desc: "Variedad de frutas frescas picadas" },
        { id: "e2", name: "Ensalada grande", price: 15000, desc: "Porción generosa ideal para compartir" },
        { id: "e3", name: "Ensalada súper", price: 20000, desc: "Con adición de helado y queso costeño" },
        { id: "e4", name: "Banana split", price: 7000, desc: "Banano, tres bolas de helado, barquillo y salsas" },
        { id: "e5", name: "Copa sencilla", price: 7000, desc: "Helado clásico de tu sabor preferido" },
        { id: "e6", name: "Copa especial", price: 10000, desc: "Helado con aderezo frutal premium" },
        { id: "e7", name: "Concha sencilla", price: 8000, desc: "Helado servido en barquillo artesanal" },
        { id: "e8", name: "Concha especial", price: 12000, desc: "Concha rellena de adiciones dulces" },
        { id: "e9", name: "Malteada pequeña", price: 7000, desc: "Vainilla, chocolate o fresa" },
        { id: "e10", name: "Malteada grande", price: 10000, desc: "Malteada súper cremosa con toppings" },
        { id: "e11", name: "Limonada cerezada pequeña", price: 7000, desc: "Refrescante toque de cerezas naturales" },
        { id: "e12", name: "Limonada cerezada grande", price: 10000, desc: "Limonada frappé gigante" },
        { id: "e13", name: "Gusanitos", price: 7000, desc: "Divertido postre infantil con gomitas" }
    ],
    "Adiciones": [
        { id: "ad1", name: "Francesa", price: 5000 },
        { id: "ad2", name: "Patacones", price: 3000 },
        { id: "ad3", name: "Gratinado", price: 5000 },
        { id: "ad4", name: "Pollo", price: 5000 },
        { id: "ad5", name: "Suiza", price: 5000 },
        { id: "ad6", name: "Maíz", price: 3000 },
        { id: "ad7", name: "Tocineta", price: 5000 },
        { id: "ad8", name: "Jamón", price: 3000 },
        { id: "ad9", name: "Cebolla", price: 1000 },
        { id: "ad10", name: "Lechuga", price: 2000 },
        { id: "ad11", name: "Queso costeño", price: 4000 }
    ]
};
