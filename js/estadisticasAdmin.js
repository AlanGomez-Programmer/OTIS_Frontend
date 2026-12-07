document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");

    const token = localStorage.getItem("token");

    const totalTickets = document.querySelector("#cantidadTickets");

    const respuesta = await listaTickets(token);

    const total = respuesta.length;

    totalTickets.textContent = total;
})