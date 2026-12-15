// Carga inicial de la base de datos «tienda» (datos simulados).
// MongoDB ejecuta este archivo automáticamente la primera vez que arranca el contenedor.

db = db.getSiblingDB("tienda");

db.productos.insertMany([
  {
    codigo: "P001",
    nombre: "Camiseta básica",
    categoria: "ropa",
    precio: 12.95,
    stock: 40,
    talla: [
      "S",
      "M",
      "L"
    ],
    color: "blanco"
  },
  {
    codigo: "P002",
    nombre: "Sudadera con capucha",
    categoria: "ropa",
    precio: 34.9,
    stock: 15,
    talla: [
      "M",
      "L",
      "XL"
    ],
    color: "gris"
  },
  {
    codigo: "P003",
    nombre: "Pantalón vaquero",
    categoria: "ropa",
    precio: 39.95,
    stock: 0,
    talla: [
      "38",
      "40",
      "42"
    ],
    color: "azul"
  },
  {
    codigo: "P004",
    nombre: "Chubasquero ligero",
    categoria: "ropa",
    precio: 24.5,
    stock: 8,
    talla: [
      "S",
      "M"
    ],
    color: "amarillo"
  },
  {
    codigo: "P005",
    nombre: "Introducción a los datos",
    categoria: "libros",
    precio: 18.0,
    stock: 22,
    autor: "Ana Rivero",
    paginas: 240
  },
  {
    codigo: "P006",
    nombre: "Volcanes de Canarias",
    categoria: "libros",
    precio: 26.0,
    stock: 5,
    autor: "Tomás Afonso",
    paginas: 312
  },
  {
    codigo: "P007",
    nombre: "Cuentos del alisio",
    categoria: "libros",
    precio: 9.95,
    stock: 30,
    autor: "Lucía Mesa",
    paginas: 128
  },
  {
    codigo: "P008",
    nombre: "Programar sin miedo",
    categoria: "libros",
    precio: 29.9,
    stock: 12,
    autor: "Ana Rivero",
    paginas: 410,
    formato: "digital"
  },
  {
    codigo: "P009",
    nombre: "Auriculares inalámbricos",
    categoria: "electronica",
    precio: 49.99,
    stock: 18,
    marca: "Sonora",
    garantia_meses: 24
  },
  {
    codigo: "P010",
    nombre: "Ratón ergonómico",
    categoria: "electronica",
    precio: 21.5,
    stock: 25,
    marca: "Ergox",
    garantia_meses: 24
  },
  {
    codigo: "P011",
    nombre: "Teclado mecánico",
    categoria: "electronica",
    precio: 64.9,
    stock: 6,
    marca: "Ergox",
    garantia_meses: 36,
    conexion: [
      "usb",
      "bluetooth"
    ]
  },
  {
    codigo: "P012",
    nombre: "Cargador rápido",
    categoria: "electronica",
    precio: 15.99,
    stock: 50,
    marca: "Sonora",
    garantia_meses: 12
  },
  {
    codigo: "P013",
    nombre: "Botella térmica",
    categoria: "hogar",
    precio: 17.5,
    stock: 33,
    capacidad_ml: 750
  },
  {
    codigo: "P014",
    nombre: "Lámpara de escritorio",
    categoria: "hogar",
    precio: 32.0,
    stock: 9,
    capacidad_ml: null,
    dimensiones: {
      alto_cm: 45,
      ancho_cm: 15
    }
  },
  {
    codigo: "P015",
    nombre: "Juego de tazas",
    categoria: "hogar",
    precio: 22.95,
    stock: 0,
    piezas: 4
  }
]);

db.clientes.insertMany([
  {
    codigo: "C01",
    nombre: "Irene Cabrera",
    email: "irene.cabrera@ejemplo.com",
    fecha_alta: ISODate("2025-02-11"),
    direccion: {
      calle: "Calle Mayor 12",
      ciudad: "La Laguna",
      isla: "Tenerife",
      cp: "38201"
    },
    intereses: [
      "lectura",
      "tecnologia"
    ],
    pedidos: [
      {
        fecha: ISODate("2025-03-02"),
        productos: [
          "P005",
          "P010"
        ],
        total: 39.5
      },
      {
        fecha: ISODate("2025-06-18"),
        productos: [
          "P008"
        ],
        total: 29.9
      }
    ]
  },
  {
    codigo: "C02",
    nombre: "Daniel Suárez",
    email: "daniel.suarez@ejemplo.com",
    fecha_alta: ISODate("2025-04-27"),
    direccion: {
      calle: "Avenida del Mar 3",
      ciudad: "Las Palmas de Gran Canaria",
      isla: "Gran Canaria",
      cp: "35007"
    },
    intereses: [
      "deporte",
      "tecnologia"
    ],
    pedidos: [
      {
        fecha: ISODate("2025-05-01"),
        productos: [
          "P009",
          "P012"
        ],
        total: 65.98
      }
    ]
  },
  {
    codigo: "C03",
    nombre: "Marta Hernández",
    email: "marta.hernandez@ejemplo.com",
    fecha_alta: ISODate("2025-07-03"),
    direccion: {
      calle: "Plaza Vieja 5",
      ciudad: "Santa Cruz de La Palma",
      isla: "La Palma",
      cp: "38700"
    },
    intereses: [
      "lectura",
      "naturaleza"
    ],
    pedidos: []
  },
  {
    codigo: "C04",
    nombre: "Óscar Delgado",
    email: "oscar.delgado@ejemplo.com",
    fecha_alta: ISODate("2024-11-15"),
    direccion: {
      calle: "Calle La Peña 21",
      ciudad: "Las Palmas de Gran Canaria",
      isla: "Gran Canaria",
      cp: "35010"
    },
    intereses: [
      "deporte"
    ],
    pedidos: [
      {
        fecha: ISODate("2024-12-20"),
        productos: [
          "P001",
          "P002",
          "P013"
        ],
        total: 65.35
      },
      {
        fecha: ISODate("2025-01-09"),
        productos: [
          "P004"
        ],
        total: 24.5
      },
      {
        fecha: ISODate("2025-08-30"),
        productos: [
          "P011"
        ],
        total: 64.9
      }
    ]
  },
  {
    codigo: "C05",
    nombre: "Nerea Rodríguez",
    email: "nerea.rodriguez@ejemplo.com",
    fecha_alta: ISODate("2025-09-08"),
    direccion: {
      calle: "Calle San Juan 7",
      ciudad: "Arrecife",
      isla: "Lanzarote",
      cp: "35500"
    },
    telefono: "600 000 105",
    pedidos: [
      {
        fecha: ISODate("2025-09-10"),
        productos: [
          "P007",
          "P006"
        ],
        total: 35.95
      }
    ]
  },
  {
    codigo: "C06",
    nombre: "Héctor Ramos",
    email: "hector.ramos@ejemplo.com",
    fecha_alta: ISODate("2025-10-21"),
    direccion: {
      calle: "Calle El Puerto 2",
      ciudad: "Puerto del Rosario",
      isla: "Fuerteventura",
      cp: "35600"
    },
    intereses: [
      "naturaleza",
      "deporte",
      "cocina"
    ],
    pedidos: [
      {
        fecha: ISODate("2025-10-22"),
        productos: [
          "P013",
          "P015"
        ],
        total: 40.45
      }
    ]
  },
  {
    codigo: "C07",
    nombre: "Carla Perdomo",
    email: "carla.perdomo@ejemplo.com",
    fecha_alta: ISODate("2026-01-14"),
    direccion: {
      calle: "Calle Real 40",
      ciudad: "La Laguna",
      isla: "Tenerife",
      cp: "38204"
    },
    intereses: [
      "cocina",
      "lectura"
    ],
    pedidos: [
      {
        fecha: ISODate("2026-01-15"),
        productos: [
          "P014"
        ],
        total: 32.0
      }
    ]
  },
  {
    codigo: "C08",
    nombre: "Samuel Medina",
    email: "samuel.medina@ejemplo.com",
    fecha_alta: ISODate("2026-02-02"),
    direccion: {
      calle: "Calle Nueva 9",
      ciudad: "San Sebastián de La Gomera",
      isla: "La Gomera",
      cp: "38800"
    },
    intereses: [
      "tecnologia"
    ]
  }
]);

print("Base de datos tienda cargada: " + db.productos.countDocuments() + " productos y " + db.clientes.countDocuments() + " clientes");
