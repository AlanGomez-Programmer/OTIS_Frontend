document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");

    const token = localStorage.getItem("token");

    const totalTickets = document.querySelector("#cantidadTickets");
    const totalTicketsCerrados = document.querySelector("#cantidadTicketsCerrados")

    const respuesta = await listaTickets(token);
    const respuestaCerrados = await listaTicketsCerrados(token);

    const total = respuesta.length;
    const totalCerrados =  respuestaCerrados.length;

    totalTickets.textContent = total;
    totalTicketsCerrados.textContent = totalCerrados;
})