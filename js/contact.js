import { actualizarContador } from "./ui.js";
import { obtenerCarrito } from "./storage.js";

const carrito = obtenerCarrito();
actualizarContador(carrito);