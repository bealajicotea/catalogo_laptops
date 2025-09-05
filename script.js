const laptops = [
  {
    nombre: "Laptop SIGN Nueva ",
    descripcion: "Procesador Intel Core i3 5005U, 8GB de RAM, 512GB SSD, Pantalla IPS Antireflejos de 15.6 Pulgadas, 2 Puertos USB, Puerto USB Tipo C, Puerto HDMI, 8H de Batería, Maus Inalámbrico Incluido",
    estado: "Nueva (Caja📦) ",
    precio: "$400",
    ram: "8gb",
    procesador: "i3",
    imagen: "imagenes/sign nueva.jpg",
  },
  {
    nombre: "Laptop Asus Nueva (Caja📦)",
    descripcion: "Procesador Intel Celeron N4500  de 11na Generación, 4GB de RAM DDR4, 128GB SSD, Pantalla IPS Full HD Antirreflejos de 14 Pulgadas, 2 Puertos USB 3.1, Puerto USB Tipo C, Puerto HDMI, 8H de Batería, Maus Inalámbrico Incluido.",
    precio: "$340",
    ram: "4gb",
    procesador: "celeron n4500",
    imagen: "imagenes/asus nueva.jpg",
  },
  {
    nombre: "Laptop HP Nueva (Caja📦)",
    descripcion: "Procesador Intel Celeron N4120 de 9na Generación, 4GB de RAM DDR4, 64GB eMMC, Pantalla IPS Full HD de 14 Pulgadas, 2 Puertos USB, 8H de Batería, Maus Inalámbrico Incluido.",
    precio: "$340",
    ram: "4gb",
    procesador: "celeron n4120",
    imagen: "imagenes/hp nueva.jpg",
  }
];

// Pintar en el HTML
const contenedor = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");
const filtro = document.getElementById("filtro");

// Función para mostrar laptops
function mostrarLaptops(lista) {
  contenedor.innerHTML = "";
  if (lista.length === 0) {
    contenedor.innerHTML = "<p>No se encontraron resultados.</p>";
    return;
  }

  lista.forEach(laptop => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${laptop.imagen}" alt="${laptop.nombre}">
      <h3>${laptop.nombre}</h3>
      <p>${laptop.descripcion}</p>
      <p><b>${laptop.precio}</b></p>
    `;
    contenedor.appendChild(card);
  });
}

// Inicial
mostrarLaptops(laptops);

// Función para filtrar según buscador y filtro
function filtrarLaptops() {
  const texto = buscador.value.toLowerCase();
  const valorFiltro = filtro.value.toLowerCase();

  const filtradas = laptops.filter(laptop => {
    const cumpleBusqueda = laptop.nombre.toLowerCase().includes(texto) ||
                           laptop.procesador.toLowerCase().includes(texto);

    const cumpleFiltro = valorFiltro === "todos" ? true : laptop.ram === valorFiltro;

    return cumpleBusqueda && cumpleFiltro;
  });

  mostrarLaptops(filtradas);
}

// Event listeners
buscador.addEventListener("input", filtrarLaptops);
filtro.addEventListener("change", filtrarLaptops);
