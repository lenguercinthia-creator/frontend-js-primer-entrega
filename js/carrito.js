
// /js/carrito.js


import { obtenerCarrito, guardarCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { eliminarDelCarrito } from "./funcionesCarrito.js"; 

const contenedor = document.getElementById("contenedor-carrito");

let carrito = obtenerCarrito();

// RENDER DEL CARRITO
const renderizarCarrito = () => {
    if (!contenedor) return; // Validación de seguridad

    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p class='parrafo'>El carrito está vacío</p>";
        actualizarContador(carrito); // Asegura que el contador del header baje a 0
        return;
    }

    carrito.forEach((producto) => {
        const item = document.createElement("div");
        item.classList.add("card");

        
        const img = document.createElement("img");
        if (producto.image) {
          
            img.src = producto.image.startsWith("./") ? `.${producto.image}` : producto.image;
        } else {
          
            img.src = "../images/logo.png";
        }
        img.alt = producto.title;

        // TÍTULO
        const titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        // DESCRIPCIÓN 
        const descripcion = document.createElement("p");
        descripcion.classList.add("parrafo");
        descripcion.textContent = producto.description || "Plan mensual seleccionado.";

        // PRECIO
        const precio = document.createElement("p");
        precio.classList.add("price"); 
        precio.textContent = `$${producto.price.toLocaleString('es-AR')} ARS`;

        // BOTÓN ELIMINAR
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("btn");
        botonEliminar.style.marginTop = "15px"; 

        // EVENTO ELIMINAR
        botonEliminar.addEventListener("click", () => {
            eliminarProducto(producto.id);
        });

        item.append(img, titulo, descripcion, precio, botonEliminar);
        contenedor.appendChild(item);
    });

    actualizarContador(carrito);
};

// ELIMINAR PRODUCTO
const eliminarProducto = (id) => {
    // 1. Filtramos el array local para actualizar la vista inmediatamente
    carrito = carrito.filter(p => p.id !== id);

    // 2. Guardamos el estado actual en el LocalStorage
    guardarCarrito(carrito);

    // 3. Sincronizamos con el módulo central de funciones del carrito
    eliminarDelCarrito(id);

    // 4. Volvemos a renderizar la interfaz
    renderizarCarrito();
};

// INIT
renderizarCarrito();