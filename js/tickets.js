const API_URL = "http://localhost:8080";

let ticketsOriginales = [];

document.addEventListener("DOMContentLoaded", () => {

    cargarTickets();

    document
        .getElementById("buscarTicket")
        .addEventListener("input", filtrarTickets);

    document
        .getElementById("filtroEstado")
        .addEventListener("change", filtrarTickets);

    document
        .getElementById("filtroPrioridad")
        .addEventListener("change", filtrarTickets);

});

async function cargarTickets() {

    try {

        const token =
            localStorage.getItem("token");

        const response =
            await fetch(
                `${API_URL}/tickets`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

        if (!response.ok) {

            throw new Error(
                "No se pudieron obtener los tickets"
            );

        }

        const tickets =
            await response.json();

        ticketsOriginales = tickets;

        mostrarTickets(tickets);

    } catch (error) {

        console.error(error);

    }

}

function mostrarTickets(tickets) {

    const contenedor =
        document.getElementById(
            "contenedorTickets"
        );

    contenedor.innerHTML = "";

    if (tickets.length === 0) {

        contenedor.innerHTML = `

            <div class="ticket-row">

                <div class="ticket-info">

                    <strong>
                        No se encontraron tickets
                    </strong>

                </div>

            </div>

        `;

        return;

    }

    tickets.forEach(ticket => {

        const fila =
            document.createElement("div");

        fila.classList.add("ticket-row");

        fila.innerHTML = `

            <div class="ticket-info">

                <strong>
                    ${ticket.titulo}
                </strong>

                <p>
                    OT-${ticket.id}
                    ·
                    ${ticket.categoria?.nombre || ""}
                </p>

            </div>

            <span class="status-proceso">

                ${ticket.estadoTicket?.nombre || "N/D"}

            </span>

            <span class="priority-alta">

                ${ticket.prioridad?.nombre || "N/D"}

            </span>

            <a href="detalle-ticket-tecnico.html?id=${ticket.id}">
                Abrir →
            </a>

        `;

        contenedor.appendChild(fila);

    });

}

function filtrarTickets() {

    const textoBusqueda =
        document
            .getElementById("buscarTicket")
            .value
            .toLowerCase();

    const estadoSeleccionado =
        document
            .getElementById("filtroEstado")
            .value;

    const prioridadSeleccionada =
        document
            .getElementById("filtroPrioridad")
            .value;

    const ticketsFiltrados =
        ticketsOriginales.filter(ticket => {

            const coincideTexto =

                ticket.titulo
                    .toLowerCase()
                    .includes(textoBusqueda)

                ||

                String(ticket.id)
                    .includes(textoBusqueda);

            const coincideEstado =

                estadoSeleccionado === ""

                ||

                ticket.estadoTicket?.nombre
                    === estadoSeleccionado;

            const coincidePrioridad =

                prioridadSeleccionada === ""

                ||

                ticket.prioridad?.nombre
                    === prioridadSeleccionada;

            return (
                coincideTexto
                &&
                coincideEstado
                &&
                coincidePrioridad
            );

        });

    mostrarTickets(
        ticketsFiltrados
    );

}