document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");

    const token = localStorage.getItem("token");

    //ESTADO
    const totalTickets = document.querySelector("#cantidadTickets");
    const totalTicketsAbiertos = document.querySelector("#cantidadTicketsAbiertos");
    const totalTicketsAsignados = document.querySelector("#cantidadTicketsAsignados");
    const totalTicketsEnProceso = document.querySelector("#cantidadTicketsEnProceso");
    const totalTicketsResueltos = document.querySelector("#cantidadTicketsResueltos");
    const totalTicketsCerrados = document.querySelector("#cantidadTicketsCerrados");

    //CATEGORIA
    const totalTicketsHardware = document.querySelector("#cantidadTicketsHardware");
    const totalTicketsSoftware = document.querySelector("#cantidadTicketsSoftware");
    const totalTicketsRedes = document.querySelector("#cantidadTicketsRedes");
    const totalTicketsAccesos = document.querySelector("#cantidadTicketsAccesos");
    const totalTicketsOtros = document.querySelector("#cantidadTicketsOtros");
    
    //ESTADO
    const respuesta = await listaTickets(token);
    const respuestaAbierta = await listaTicketsAbiertos(token);
    const respuestaAsignados = await listaTicketsAsignados(token);
    const respuestaEnProceso = await listaTicketsEnProceso(token);
    const respuestaResueltos = await listaTicketsResueltos(token);
    const respuestaCerrados = await listaTicketsCerrados(token);

    //CATEGORIA
    const respeustaHardware = await listaTicketsHardware(token);
    const respeustaSoftware = await listaTicketsSoftware(token);
    const respuestaRedes = await listaTicketsRedes(token);
    const respuestaAccesos = await listaTicketsAccesos(token);
    const respuestaOtros = await listaTicketsOtros(token);

    //ESTADO
    const total = respuesta.length;
    const totalAbiertos = respuestaAbierta.length;
    const totalAsignados = respuestaAsignados.length;
    const totalEnProceso = respuestaEnProceso.length;
    const totalResueltos = respuestaResueltos.length;
    const totalCerrados =  respuestaCerrados.length;

    //CATEGORIA
    const totalHardware = respeustaHardware.length;
    const totalSoftware = respeustaSoftware.length;
    const totalRedes = respuestaRedes.length;
    const totalAccesos = respuestaAccesos.length;
    const totalOtros = respuestaOtros.length;

    //ESTADO
    totalTickets.textContent = total;
    totalTicketsAbiertos.textContent = totalAbiertos;
    totalTicketsAsignados.textContent = totalAsignados;
    totalTicketsEnProceso.textContent = totalEnProceso;
    totalTicketsResueltos.textContent = totalResueltos;
    totalTicketsCerrados.textContent = totalCerrados;

    //CATEGORIA
    totalTicketsHardware.textContent = totalHardware;
    totalTicketsSoftware.textContent = totalSoftware;
    totalTicketsRedes.textContent = totalRedes;
    totalTicketsAccesos.textContent = totalAccesos;
    totalTicketsOtros.textContent = totalOtros;
})