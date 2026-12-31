/*
 * Obra y colecciones — The Ink Engine
 * Mantenimiento:
 *  - Cada obra de window.WORKS lleva "collection" con un id de window.COLLECTIONS
 *    (marinas, botanico, maquinas, flores, beagle).
 *  - Cada coleccion tiene su subpagina en galeria/<id>.html; gallery.html es el indice.
 *  - Para sumar una coleccion: agregar un objeto a window.COLLECTIONS (id, name, description;
 *    cover, coverAlt, coverW, coverH si tiene portada; opcional status: "upcoming" y limit).
 *    Las tarjetas y los contadores se generan solos en gallery.html, galeria/*.html e index.html.
 */
window.COLLECTIONS = [
  {
    "id": "marinas",
    "name": {
      "es": "Marinas",
      "en": "Seascapes"
    },
    "description": {
      "es": "Puertos, veleros y niebla: el agua como medida de todo lo demás.",
      "en": "Harbours, sailboats and fog: water as the measure of everything else."
    },
    "cover": "images/works/veleros-en-la-niebla",
    "coverAlt": {
      "es": "Cuatro veleros en la niebla sobre agua oscura, acuarela de Leonardo Calcagno.",
      "en": "Four sailboats in the fog over dark water, watercolor by Leonardo Calcagno."
    },
    "coverW": 1440,
    "coverH": 606
  },
  {
    "id": "botanico",
    "name": {
      "es": "Botánico",
      "en": "Botanical"
    },
    "description": {
      "es": "Pastizales, espigas y lo que crece despacio sobre el papel.",
      "en": "Grasses, wheat spikes and what grows slowly on paper."
    },
    "cover": "images/works/granja",
    "coverAlt": {
      "es": "Pastizales secos y espigas en ocres y sombras tostadas, acuarela de Leonardo Calcagno.",
      "en": "Dry grasses and wheat spikes in ochre and burnt umber, watercolor by Leonardo Calcagno."
    },
    "coverW": 1092,
    "coverH": 1440
  },
  {
    "id": "maquinas",
    "name": {
      "es": "Máquinas",
      "en": "Machines"
    },
    "description": {
      "es": "Grúas, calderas y estructuras que recuerdan para qué fueron hechas.",
      "en": "Cranes, boilers and structures that remember what they were built for."
    },
    "cover": "images/works/15",
    "coverAlt": {
      "es": "Gran máquina vertical con ruedas y pasarelas sobre papel, acuarela de Leonardo Calcagno.",
      "en": "Large vertical machine with wheels and walkways on paper, watercolor by Leonardo Calcagno."
    },
    "coverW": 1021,
    "coverH": 1440
  },
  {
    "id": "flores",
    "name": {
      "es": "Flores",
      "en": "Flowers"
    },
    "description": {
      "es": "Margaritas silvestres y pétalos que se resisten al viento.",
      "en": "Wild daisies and petals that hold their ground against the wind."
    },
    "cover": "images/works/flores-silvestres",
    "coverAlt": {
      "es": "Margaritas silvestres de pétalos blancos entre pastos altos, acuarela de Leonardo Calcagno.",
      "en": "Wild white daisies among tall grasses, watercolor by Leonardo Calcagno."
    },
    "coverW": 1038,
    "coverH": 1440
  },
  {
    "id": "beagle",
    "name": {
      "es": "HMS Beagle",
      "en": "HMS Beagle"
    },
    "description": {
      "es": "Fitz Roy, el Beagle y la navegación en los mares del sur. Serie limitada de diez obras.",
      "en": "Fitz Roy, the Beagle and sailing the southern seas. A limited series of ten works."
    },
    "status": "upcoming",
    "limit": 10
  }
];

window.WORKS = [
  {
    "id": "01",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/01",
    "w": 1007,
    "h": 1440,
    "title": {
      "es": "Descanso del pescador",
      "en": "Fisherman's Rest"
    },
    "alt": {
      "es": "Estudio en acuarela y tinta de una vela y un ancla sobre papel.",
      "en": "Watercolor and ink study of a sail and an anchor on paper."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138550.jpg",
    "dimensions": {
      "es": "35 × 50 cm (13,8 × 19,7 in)",
      "en": "35 × 50 cm (13.8 × 19.7 in)"
    },
    "palette": [
      "#828487",
      "#717274",
      "#5f5f60",
      "#4c4a49",
      "#181512"
    ],
    "collection": "marinas"
  },
  {
    "id": "02",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/02",
    "w": 1440,
    "h": 674,
    "title": {
      "es": "Sin propulsión",
      "en": "Without Propulsion"
    },
    "alt": {
      "es": "Estudio marino con dos barcos fantásticos navegando bajo un cielo nublado.",
      "en": "Seascape study with two fantastical boats sailing under a cloudy sky."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138578.jpg",
    "dimensions": {
      "es": "37,2 × 17,5 cm (14,6 × 6,9 in)",
      "en": "37.2 × 17.5 cm (14.6 × 6.9 in)"
    },
    "palette": [
      "#888883",
      "#7a7771",
      "#5f4b3a",
      "#686158",
      "#afa797"
    ],
    "collection": "marinas"
  },
  {
    "id": "03",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/03",
    "w": 1440,
    "h": 674,
    "title": {
      "es": "Tráfico naval",
      "en": "Naval Traffic"
    },
    "alt": {
      "es": "Marina amplia con varios barcos y estructuras flotantes entre nubes.",
      "en": "Wide seascape with several boats and floating structures among clouds."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138607.jpg",
    "dimensions": {
      "es": "37,2 × 18 cm (14,6 × 7,1 in)",
      "en": "37.2 × 18 cm (14.6 × 7.1 in)"
    },
    "palette": [
      "#a0a4af",
      "#969aa6",
      "#888f99",
      "#a8acb7",
      "#788086"
    ],
    "collection": "marinas"
  },
  {
    "id": "04",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/04",
    "w": 1032,
    "h": 1440,
    "title": {
      "es": "El peso de la vida",
      "en": "The Weight of Life"
    },
    "alt": {
      "es": "Estudio de un velamen y un casco inclinado con líneas de tinta.",
      "en": "Study of a sail and a tilted hull drawn with ink lines."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138663.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#857f73",
      "#625a4e",
      "#746d61",
      "#4f463a",
      "#978f81"
    ],
    "collection": "marinas"
  },
  {
    "id": "05",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/05",
    "w": 1440,
    "h": 300,
    "title": {
      "es": "Puerto",
      "en": "Harbor"
    },
    "alt": {
      "es": "Puerto largo en miniatura: barcos, grúas y un faro sobre una franja de papel.",
      "en": "Miniature long harbour: boats, cranes and a lighthouse on a strip of paper."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138674.jpg",
    "dimensions": {
      "es": "55 × 11,5 cm (21,7 × 4,5 in)",
      "en": "55 × 11.5 cm (21.7 × 4.5 in)"
    },
    "palette": [
      "#8b8681",
      "#776e65",
      "#a98d6d",
      "#b9aea0",
      "#56493e"
    ],
    "collection": "marinas"
  },
  {
    "id": "06",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/06",
    "w": 1014,
    "h": 1440,
    "title": {
      "es": "Cambio de lámpara",
      "en": "Changing the Lamp"
    },
    "alt": {
      "es": "Estructura mecánica alta con torre y refuerzos metálicos.",
      "en": "Tall mechanical structure with a tower and metal braces."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138689.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#bcb7aa",
      "#564029",
      "#352519",
      "#aca491",
      "#7f5a30"
    ],
    "collection": "maquinas"
  },
  {
    "id": "07",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/07",
    "w": 1014,
    "h": 1440,
    "title": {
      "es": "Gancho",
      "en": "Hook"
    },
    "alt": {
      "es": "Estudio de un casco y su mástil en diagonal sobre papel.",
      "en": "Study of a hull and its mast set diagonally on paper."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138703.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#5a5044",
      "#75654d",
      "#413932",
      "#89785a",
      "#918876"
    ],
    "collection": "maquinas"
  },
  {
    "id": "08",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/08",
    "w": 1024,
    "h": 1440,
    "title": {
      "es": "07",
      "en": "07"
    },
    "alt": {
      "es": "Barcos rojos y azules agrupados en una composición vertical.",
      "en": "Red and blue boats clustered in a vertical composition."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138714.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#8d4527",
      "#b3925a",
      "#a1673d",
      "#5f3223",
      "#808685"
    ],
    "collection": "maquinas"
  },
  {
    "id": "09",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/09",
    "w": 810,
    "h": 1440,
    "title": {
      "es": "Sky Home",
      "en": "Sky Home"
    },
    "alt": {
      "es": "Máquina flotante con torre cilíndrica y casco de madera.",
      "en": "Floating machine with a cylindrical tower and a wooden hull."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138728.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#352d27",
      "#61564c",
      "#4b4239",
      "#83817f",
      "#1e1916"
    ],
    "collection": "maquinas"
  },
  {
    "id": "10",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/10",
    "w": 978,
    "h": 1440,
    "title": {
      "es": "Hogar oxidado",
      "en": "Rusted Home"
    },
    "alt": {
      "es": "Casa-estructura sobre pilotes con detalles mecánicos.",
      "en": "House-like structure on pilings with mechanical details."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138739.jpg",
    "dimensions": {
      "es": "19 × 27,5 cm (7,5 × 10,8 in)",
      "en": "19 × 27.5 cm (7.5 × 10.8 in)"
    },
    "palette": [
      "#998d83",
      "#887a6f",
      "#786756",
      "#b0a89c",
      "#625142"
    ],
    "collection": "maquinas"
  },
  {
    "id": "11",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/11",
    "w": 972,
    "h": 1440,
    "title": {
      "es": "Faro Steampunk",
      "en": "Steampunk Lighthouse"
    },
    "alt": {
      "es": "Barco de vapor fantástico con chimenea alta y banderas rojas.",
      "en": "Fantastical steamboat with a tall stack and red flags."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138752.jpg",
    "dimensions": {
      "es": "37,5 × 54,5 cm (14,8 × 21,5 in)",
      "en": "37.5 × 54.5 cm (14.8 × 21.5 in)"
    },
    "palette": [
      "#bab29b",
      "#a1a9b4",
      "#b4a584",
      "#736555",
      "#888177"
    ],
    "collection": "maquinas"
  },
  {
    "id": "12",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/12",
    "w": 997,
    "h": 1440,
    "title": {
      "es": "Sueños de Papel",
      "en": "Paper Dreams"
    },
    "alt": {
      "es": "Nave alargada con mástil, aparejo y una gran hélice.",
      "en": "Elongated vessel with mast, rigging and a large propeller."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138770.jpg",
    "dimensions": {
      "es": "35 × 50 cm (13,8 × 19,7 in)",
      "en": "35 × 50 cm (13.8 × 19.7 in)"
    },
    "palette": [
      "#a69475",
      "#261b16",
      "#706659",
      "#41342a",
      "#81807d"
    ],
    "collection": "maquinas"
  },
  {
    "id": "13",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/13",
    "w": 1031,
    "h": 1440,
    "title": {
      "es": "Fábrica",
      "en": "Factory"
    },
    "alt": {
      "es": "Estudio de una nave imaginaria con cabos tensados, poleas y una gran rueda sobre fondo ocre.",
      "en": "Study of an imaginary vessel with taut ropes, pulleys and a large wheel on an ochre ground."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138785.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#4c3a2e",
      "#5f4c3c",
      "#72604d",
      "#b19e82",
      "#bfb096"
    ],
    "collection": "maquinas"
  },
  {
    "id": "14",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/14",
    "w": 1023,
    "h": 1440,
    "title": {
      "es": "El peso de la vida",
      "en": "The Weight of Life"
    },
    "alt": {
      "es": "Estudio de cabos y poleas tensados sobre un fondo ocre.",
      "en": "Study of taut ropes and pulleys on an ochre ground."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138804.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#b9b09d",
      "#b0a48f",
      "#837560",
      "#978e7e",
      "#4a3c2e"
    ],
    "collection": "maquinas"
  },
  {
    "id": "15",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/15",
    "w": 1021,
    "h": 1440,
    "title": {
      "es": "Agobio",
      "en": "Overwhelm"
    },
    "alt": {
      "es": "Gran máquina vertical con ruedas y pasarelas sobre papel.",
      "en": "Large vertical machine with wheels and walkways on paper."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138826.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#251d18",
      "#90897d",
      "#3d332b",
      "#564c3f",
      "#696157"
    ],
    "collection": "maquinas"
  },
  {
    "id": "16",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/16",
    "w": 1024,
    "h": 1440,
    "title": {
      "es": "En reparaciones",
      "en": "Under Repair"
    },
    "alt": {
      "es": "Nave con casco rosado y estructura mecánica alada.",
      "en": "Vessel with a pink hull and a winged mechanical structure."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138843.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#b09576",
      "#271a13",
      "#a07c52",
      "#503b2a",
      "#b8ac99"
    ],
    "collection": "maquinas"
  },
  {
    "id": "17",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/17",
    "w": 1031,
    "h": 1440,
    "title": {
      "es": "Amarrando",
      "en": "Mooring"
    },
    "alt": {
      "es": "Mástil y aparejo con formas orgánicas y líneas finas.",
      "en": "Mast and rigging with organic shapes and fine lines."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138860.jpg",
    "dimensions": {
      "es": "25 × 35 cm (9,8 × 13,8 in)",
      "en": "25 × 35 cm (9.8 × 13.8 in)"
    },
    "palette": [
      "#aba497",
      "#8a8478",
      "#9e9586",
      "#797264",
      "#655e4f"
    ],
    "collection": "maquinas"
  },
  {
    "id": "18",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/18",
    "w": 989,
    "h": 1440,
    "title": {
      "es": "Titán",
      "en": "Titan"
    },
    "alt": {
      "es": "Estructura portuaria con casco redondeado y detalles de máquinas.",
      "en": "Harbour structure with a rounded hull and machine details."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138874.jpg",
    "dimensions": {
      "es": "36,5 × 55 cm (14,4 × 21,7 in)",
      "en": "36.5 × 55 cm (14.4 × 21.7 in)"
    },
    "palette": [
      "#af9b88",
      "#83776c",
      "#9a8c7f",
      "#726354",
      "#9d8568"
    ],
    "collection": "maquinas"
  },
  {
    "id": "19",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/19",
    "w": 997,
    "h": 1440,
    "title": {
      "es": "Amarres",
      "en": "Moorings"
    },
    "alt": {
      "es": "Barcos y figuras minúsculas en una escena de niebla.",
      "en": "Boats and tiny figures in a misty scene."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138895.jpg",
    "dimensions": {
      "es": "35 × 50 cm (13,8 × 19,7 in)",
      "en": "35 × 50 cm (13.8 × 19.7 in)"
    },
    "palette": [
      "#b4afa1",
      "#696257",
      "#574f44",
      "#7c7569",
      "#868685"
    ],
    "collection": "maquinas"
  },
  {
    "id": "20",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "maquinaria",
    "src": "images/works/20",
    "w": 1002,
    "h": 1440,
    "title": {
      "es": "Lucha de Clases",
      "en": "Class Struggle"
    },
    "alt": {
      "es": "Composición vertical con grandes ruedas y una pequeña casa flotante.",
      "en": "Vertical composition with large wheels and a small floating house."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1794527138912.jpg",
    "dimensions": {
      "es": "35 × 50 cm (13,8 × 19,7 in)",
      "en": "35 × 50 cm (13.8 × 19.7 in)"
    },
    "palette": [
      "#46392c",
      "#7c6c4e",
      "#241c17",
      "#5e584c",
      "#7d7b72"
    ],
    "collection": "maquinas"
  },
  {
    "id": "faro",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/faro",
    "w": 1440,
    "h": 638,
    "year": "2025",
    "title": {
      "es": "Faro",
      "en": "Lighthouse"
    },
    "alt": {
      "es": "Marina en acuarela sobre papel: un velero amarillo y un faro en el horizonte bajo un cielo de niebla.",
      "en": "Watercolor seascape on paper: a yellow sailboat and a lighthouse on the horizon under a misty sky."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "dimensions": {
      "es": "53.1 × 24.1 cm · 20.9 × 9.5 in",
      "en": "53.1 × 24.1 cm · 20.9 × 9.5 in"
    },
    "paper": {
      "es": "Papel con bordes: 54.9 × 25.9 cm · 21.6 × 10.2 in",
      "en": "Paper with borders: 54.9 × 25.9 cm · 21.6 × 10.2 in"
    },
    "source": "1794356898645.jpg",
    "palette": [
      "#70767b",
      "#848788",
      "#5d646c",
      "#2a303c",
      "#39404c"
    ],
    "collection": "marinas"
  },
  {
    "id": "saliendo-a-pescar",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/saliendo-a-pescar",
    "w": 1440,
    "h": 940,
    "title": {
      "es": "Saliendo a pescar",
      "en": "Heading Out to Fish"
    },
    "alt": {
      "es": "Acuarela sobre papel: un pesquero con bandera roja navega sobre un mar verde bajo un cielo bajo con aves.",
      "en": "Watercolor on paper: a fishing boat with a red flag sails on a green sea beneath a low sky with birds."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "dimensions": {
      "es": "52 × 34.7 cm · 20.5 × 13.7 in",
      "en": "52 × 34.7 cm · 20.5 × 13.7 in"
    },
    "paper": {
      "es": "Papel con bordes: 54.9 × 37.3 cm · 21.6 × 14.7 in",
      "en": "Paper with borders: 54.9 × 37.3 cm · 21.6 × 14.7 in"
    },
    "source": "1794368690652.jpg",
    "palette": [
      "#768a84",
      "#627973",
      "#4f6760",
      "#8a9c97",
      "#a1acad"
    ],
    "collection": "marinas"
  },
  {
    "id": "veleros-en-la-niebla",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "marina",
    "src": "images/works/veleros-en-la-niebla",
    "w": 1440,
    "h": 606,
    "year": "2026",
    "title": {
      "es": "Veleros en la niebla",
      "en": "Sailboats in the Fog"
    },
    "alt": {
      "es": "Acuarela sobre papel: cuatro veleros en la niebla sobre agua oscura, con velas tenues en rojo, amarillo y azul.",
      "en": "Watercolor on paper: four sailboats in the fog over dark water, with faint red, yellow and blue sails."
    },
    "note": {
      "es": "Basada en una fotografía de una regata tomada desde la Escollera Norte de Mar del Plata el 15 de noviembre de 2026.",
      "en": "Based on a photograph of a regatta taken from the North Breakwater of Mar del Plata on November 15, 2026."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel Canson 140 lb",
      "en": "Classic watercolor on Canson 140 lb paper"
    },
    "source": "1795463077457.jpg",
    "dimensions": {
      "es": "53 × 22,18 cm · 20,9 × 8,7 in",
      "en": "53 × 22.18 cm · 20.9 × 8.7 in"
    },
    "paper": {
      "es": "Papel con bordes: 55 × 24,18 cm · 21,7 × 9,5 in",
      "en": "Paper with borders: 55 × 24.18 cm · 21.7 × 9.5 in"
    },
    "palette": [
      "#9ca7af",
      "#aab3bb",
      "#818c95",
      "#8e99a2",
      "#758089"
    ],
    "collection": "marinas"
  },
  {
    "id": "granja",
    "status": "disponible",
    "technique": "acuarela",
    "subject": "botanica",
    "src": "images/works/granja",
    "w": 1092,
    "h": 1440,
    "year": "2026",
    "title": {
      "es": "Granja",
      "en": "Granja"
    },
    "alt": {
      "es": "Acuarela sobre papel: pastizales secos y espigas en ocres, sienas y sombras tostadas bajo un horizonte bajo.",
      "en": "Watercolor on paper: dry grasses and wheat spikes in ochre, sienna, and burnt umber beneath a low horizon."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1796854905912.jpg",
    "dimensions": {
      "es": "18 × 13,5 cm (7,1 × 5,3 in)",
      "en": "18 × 13.5 cm (7.1 × 5.3 in)"
    },
    "palette": [
      "#7c766c",
      "#8e897e",
      "#696258",
      "#564e44",
      "#413930"
    ],
    "collection": "botanico"
  },
  {
    "id": "flores-silvestres",
    "status": "vendido",
    "technique": "acuarela",
    "subject": "botanica",
    "src": "images/works/flores-silvestres",
    "w": 1038,
    "h": 1440,
    "year": "2026",
    "title": {
      "es": "Flores silvestres",
      "en": "Wildflowers"
    },
    "alt": {
      "es": "Acuarela sobre papel: margaritas silvestres de pétalos blancos y centros oscuros entre pastos altos y un horizonte bajo.",
      "en": "Watercolor on paper: wild white daisies with dark centers among tall grasses beneath a low horizon."
    },
    "medium": {
      "es": "Acuarela clásica sobre papel 140 lb",
      "en": "Classic watercolor on 140 lb paper"
    },
    "source": "1796856220630.jpg",
    "dimensions": {
      "es": "18 × 13,5 cm (7,1 × 5,3 in)",
      "en": "18 × 13.5 cm (7.1 × 5.3 in)"
    },
    "palette": [
      "#1b1b1f",
      "#2b2c2e",
      "#858778",
      "#707266",
      "#414241"
    ],
    "collection": "flores"
  }
];
