
// /js/ui.js 


// ACTUALIZAR CONTADOR DEL CARRITO
export const actualizarContador = (carrito) => {
    const contador = document.getElementById("contador-carrito");

    if (!contador) return;

    contador.textContent = carrito.length;
};

// MOSTRAR MENSAJES AL USUARIO (TOAST NOTIFICATION)
export const mostrarToast = (mensaje) => {
    // Creamos el elemento del toast
    const toast = document.createElement("div");
    toast.classList.add("toast");
    toast.textContent = mensaje;

    // Lo inyectamos en el cuerpo del documento
    document.body.appendChild(toast);

    // Animación de entrada (pequeño delay para que el CSS detecte la transición)
    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    // Animación de salida y remoción automática del DOM tras 2.5 segundos
    setTimeout(() => {
        toast.classList.remove("show");

        // Esperamos a que termine la transición de CSS (0.4s) para borrarlo definitivamente
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 2500);
};