const API_URL = "http://localhost:8080";

let ticketsOriginales = [];

document.addEventListener("DOMContentLoaded", () => {

    console.log("MIS ASIGNADOS CARGADO");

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
            localStorage.getItem(
                "token"
            );

        const response =
            await fetch(
                `${API_URL}/tickets`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        if (!response.ok) {

            throw new Error(
                "No se pudieron cargar los tickets"
            );

        }

        const tickets =
            await response.json();

        console.log(
            "Tickets recibidos:",
            tickets
        );

        ticketsOriginales =
            tickets;

        mostrarTickets(
            tickets
        );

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

    tickets.forEach(ticket => {

        const fila =
            document.createElement("div");

        fila.classList.add(
            "ticket-row"
        );

        fila.innerHTML = `

            <div class="ticket-info">

                <strong>
                    ${ticket.titulo}
                </strong>

                <p>
                    OT-${ticket.id}
                    ·
                    ${ticket.categoria?.nombre || "N/D"}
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

        contenedor.appendChild(
            fila
        );

    });

}

function filtrarTickets() {

    const texto =
        document
            .getElementById(
                "buscarTicket"
            )
            .value
            .toLowerCase();

    const estado =
        document
            .getElementById(
                "filtroEstado"
            )
            .value;

    const prioridad =
        document
            .getElementById(
                "filtroPrioridad"
            )
            .value;

    const resultado =
        ticketsOriginales.filter(
            ticket => {

                const coincideTexto =

                    ticket.titulo
                        .toLowerCase()
                        .includes(texto)

                    ||

                    String(
                        ticket.id
                    ).includes(texto);

                const coincideEstado =

                    estado === ""

                    ||

                    ticket.estadoTicket?.nombre
                        === estado;

                const coincidePrioridad =

                    prioridad === ""

                    ||

                    ticket.prioridad?.nombre
                        === prioridad;

                return (
                    coincideTexto
                    &&
                    coincideEstado
                    &&
                    coincidePrioridad
                );

            }
        );

    mostrarTickets(
        resultado
    );

}