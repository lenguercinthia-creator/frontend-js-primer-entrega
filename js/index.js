


// /js/index.js 


// IMPORTS
import { agregarAlCarrito } from "./funcionesCarrito.js";
import { actualizarContador, mostrarToast } from "./ui.js"; 
import { obtenerCarrito } from "./storage.js";

// CONTENEDOR
const contenedor = document.getElementById("contenedor-tarjetas");

// ESTADO (curso seleccionado)
let cursoSeleccionado = null;

// DATOS 
const productos = [
    {
        id: 1,
        title: "Business English",
        description: "Communicate professionally in meetings and emails.",
        image: "./images/business.png",
    },
    {
        id: 2,
        title: "English for IT",
        description: "Boost your career in tech with better English.",
        image: "./images/IT.png",
    },
    {
        id: 3,
        title: "General English",
        description: "Feel more confident using English in everyday situations.",
        image: "./images/general.png",
    },
    {
        id: 4,
        title: "Conversation Practice",
        description: "Gain confidence and fluency through real conversations.",
        image: "./images/speaking.png",
    }
];

// DATOS - PLANES (PRICING)
const planes = [
    { nombre: "Starter", precio: 80000 },
    { nombre: "Most Popular", precio: 120000 },
    { nombre: "Pro", precio: 180000 }
];

// RENDER DE CURSOS
const renderizarProductos = (productos) => {
    if (!contenedor) return; // Validación por si no estás en la página principal

    contenedor.innerHTML = "";

    productos.forEach((producto) => {
        const card = document.createElement("article");
        card.classList.add("card", "text-secondary");

        const img = document.createElement("img");
        img.src = producto.image;
        img.alt = producto.title;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        const description = document.createElement("p");
        description.classList.add("parrafo");
        description.textContent = producto.description;

        const boton = document.createElement("button");
        boton.textContent = "Choose Course";
        boton.classList.add("btn");

        // SELECCIONAR CURSO 
        boton.addEventListener("click", () => {
            cursoSeleccionado = producto;
            console.log("Curso seleccionado:", producto);

            mostrarToast(`Seleccionaste el curso: ${producto.title}`);
        });

        card.append(img, titulo, description, boton);
        contenedor.appendChild(card);
    });
};

// CONECTAR BOTONES DE PRICING
const conectarBotonesPricing = () => {
    const botones = document.querySelectorAll(".price-card button");

    botones.forEach((boton, index) => {
        boton.addEventListener("click", () => {
            // Validación con Toast 
            if (!cursoSeleccionado) {
                mostrarToast("Primero elegí un curso");
                return;
            }

            const plan = planes[index];

            // Producto final combinado con ID único basado en tiempo
            const productoFinal = {
                id: Date.now(),
                title: `${cursoSeleccionado.title} - ${plan.nombre}`,
                description: cursoSeleccionado.description,
                image: cursoSeleccionado.image,
                price: plan.precio
            };

            console.log("Producto agregado al carrito:", productoFinal);
            agregarAlCarrito(productoFinal);
        });
    });
};

// INIT
const init = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

    renderizarProductos(productos);
    conectarBotonesPricing();
};

// EJECUCIÓN
init();