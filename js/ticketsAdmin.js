let ticketsOriginales = [];

document.addEventListener("DOMContentLoaded", async () => {

    const token = localStorage.getItem("token");

    await cargarTickets(token);

    document
        .querySelector("#buscarTicket")
        .addEventListener("input", filtrarTickets);

    document
        .querySelector("#filtroEstado")
        .addEventListener("change", filtrarTickets);

})

async function cargarTickets(token) {

    const tickets = await listaTickets(token);

    ticketsOriginales = tickets || [];

    mostrarTickets(ticketsOriginales);

}

function mostrarTickets(tickets) {

    const contenedor = document.querySelector("#contenedorTickets");

    contenedor.textContent = "";

    if (tickets.length === 0) {

        const contenedorMensajeError = document.createElement("div");
        contenedorMensajeError.classList("ticket-row");

        const contenedorInfo = document.createElement("div");
        contenedorInfo.classLis.add("ticket-info");

        const mensaje = document.createElement("strong");

        mensaje.textContent = "No hay tickets";

        contenedorInfo.appendChild(mensaje);
        contenedorMensajeError.appendChild(contenedorInfo);
        contenedor.appendChild(contenedorMensajeError)

        return;
    }

    tickets.forEach(ticket => {

        const fila = document.createElement("div");
        fila.classList.add("ticket-row");

        const estado = ticket.estadoTicket?.nombre || "N/D";
        const claseEstado = claseEstadoTicket(estado);
        const textoBoton = estado === "ABIERTA" ? "Asignar" : "Gestionar";

        const contenedorInfo = document.createElement("div");
        contenedorInfo.classList.add("ticket-info");

        const titulo = document.createElement("strong");
        const descripcion = document.createElement("p")

        titulo.textContent = `${ticket.titulo}`;
        descripcion.textContent = ` OT-${ticket.id} · ${ticket.categoria?.nombre || "N/D"} · ${formatearFecha(ticket.fechaCreacion)}`

        const prioridad = document.createElement("span");
        prioridad.classList.add(`${clasePrioridadTicket(ticket.prioridad?.nombre)}`)
        
        const estadoTicket = document.createElement("span");
        estadoTicket.classList.add(`${claseEstado}`)

        prioridad.textContent = `${ticket.prioridad?.nombre || "N/D"}`;
        estadoTicket.textContent = `${nombreEstado(estado)}`;

        const linkTicketInfo = document.createElement("a");
        linkTicketInfo.href = `detalle-ticket-admin.html?id=${ticket.id}`;

        linkTicketInfo.textContent = `${textoBoton} →`;
        
        contenedorInfo.append(titulo, descripcion);
        fila.append(contenedorInfo, prioridad, estadoTicket, linkTicketInfo);
        contenedor.appendChild(fila);

    });

}

function filtrarTickets() {

    const texto = document
        .querySelector("#buscarTicket")
        .value
        .toLowerCase();

    const estado = document
        .querySelector("#filtroEstado")
        .value;

    const resultado = ticketsOriginales.filter(ticket => {

        const coincideTexto =
            ticket.titulo
                .toLowerCase()
                .includes(texto)
            ||
            String(ticket.id).includes(texto);

        const coincideEstado =
            estado === ""
            ||
            ticket.estadoTicket?.nombre === estado;

        return coincideTexto && coincideEstado;

    });

    mostrarTickets(resultado);

}

function claseEstadoTicket(estado) {

    switch (estado) {
        case "ABIERTA":
            return "status-abierto";
        case "ASIGNADA":
        case "EN_PROCESO":
            return "status-proceso";
        default:
            return "status-cerrado";
    }

}

function nombreEstado(estado) {

    switch (estado) {
        case "ABIERTA":
            return "Abierta";
        case "ASIGNADA":
            return "Asignada";
        case "EN_PROCESO":
            return "En proceso";
        case "RESUELTA":
            return "Resuelta";
        case "CERRADA":
            return "Cerrada";
        default:
            return estado;
    }

}
