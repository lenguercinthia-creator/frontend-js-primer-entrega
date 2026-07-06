
// /js/funcionesCarrito.js - COMPLETO Y CORREGIDO


import { guardarCarrito, obtenerCarrito } from "./storage.js";
import { actualizarContador, mostrarToast } from "./ui.js"; 

let carrito = obtenerCarrito();

// AGREGAR PRODUCTO
export const agregarAlCarrito = (producto) => {

    const existe = carrito.find(p => p.id === producto.id);

    if (existe) {
        mostrarToast("El producto ya está en el carrito"); 
        return;
    }

    carrito.push(producto);

    guardarCarrito(carrito);
    actualizarContador(carrito);
    mostrarToast("Producto agregado al carrito"); 
};

// ELIMINAR PRODUCTO
export const eliminarDelCarrito = (id) => {

    carrito = carrito.filter(p => p.id !== id);

    guardarCarrito(carrito);
    actualizarContador(carrito);
};

// OBTENER ITEMS 
export const obtenerItemsCarrito = () => carrito;