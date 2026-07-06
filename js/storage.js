const KEY = "carrito";

// GUARDAR
export const guardarCarrito = (carrito) => {
    localStorage.setItem(KEY, JSON.stringify(carrito));
};

// OBTENER
export const obtenerCarrito = () => {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
};

// LIMPIAR 
export const vaciarCarrito = () => {
    localStorage.removeItem(KEY);
};