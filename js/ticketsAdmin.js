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

    contenedor.innerHTML = "";

    if (tickets.length === 0) {

        contenedor.innerHTML = `
            <div class="ticket-row">
                <div class="ticket-info">
                    <strong>No hay tickets</strong>
                </div>
            </div>
        `;

        return;
    }

    tickets.forEach(ticket => {

        const fila = document.createElement("div");
        fila.classList.add("ticket-row");

        const estado = ticket.estadoTicket?.nombre || "N/D";
        const claseEstado = claseEstadoTicket(estado);
        const textoBoton = estado === "ABIERTA" ? "Asignar" : "Gestionar";

        fila.innerHTML = `
            <div class="ticket-info">
                <strong>${ticket.titulo}</strong>
                <p>
                    OT-${ticket.id} · ${ticket.categoria?.nombre || "N/D"} · ${formatearFecha(ticket.fechaCreacion)}
                </p>
            </div>
            <span class="${clasePrioridadTicket(ticket.prioridad?.nombre)}">
                ${ticket.prioridad?.nombre || "N/D"}
            </span>
            <span class="${claseEstado}">
                ${nombreEstado(estado)}
            </span>
            <a href="detalle-ticket-admin.html?id=${ticket.id}">
                ${textoBoton} →
            </a>
        `;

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
