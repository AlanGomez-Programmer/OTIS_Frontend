document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");

    const token = localStorage.getItem("token");

    const totalTickets = document.querySelector("#cantidadTickets");
    const totalTicketsCerrados = document.querySelector("#cantidadTicketsCerrados");
    const totalTicketsEnProceso = document.querySelector("#cantidadTicketsEnProceso");
    const totalTicketsAbiertos = document.querySelector("#cantidadTicketsAbiertos");
    const totalTicketsAsignados = document.querySelector("#cantidadTicketsAsignados");

    const respuesta = await listaTickets(token);
    const respuestaCerrados = await listaTicketsCerrados(token);
    const respuestaEnProceso = await listaTicketsEnProceso(token);
    const respuestaAbierta = await listaTicketsAbiertos(token);
    const respuestaAsignados = await listaTicketsAsignados(token);

    const total = respuesta.length;
    const totalCerrados =  respuestaCerrados.length;
    const totalEnProceso = respuestaEnProceso.length;
    const totalAbiertos = respuestaAbierta.length;
    const totalAsignados = respuestaAsignados.length;

    totalTickets.textContent = total;
    totalTicketsCerrados.textContent = totalCerrados;
    totalTicketsEnProceso.textContent = totalEnProceso;
    totalTicketsAbiertos.textContent = totalAbiertos;
    totalTicketsAsignados.textContent = totalAsignados;
})