const API_URL = "http://localhost:8080";

let ticketsOriginales = [];

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "COLA DEL EQUIPO CARGADA"
    );

    cargarTickets();

    document
        .getElementById("buscarTicket")
        .addEventListener(
            "input",
            filtrarTickets
        );

    document
        .getElementById("filtroEstado")
        .addEventListener(
            "change",
            filtrarTickets
        );

});

async function cargarTickets() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        const response =
            await fetch(
                `${API_URL}/tickets/asignados`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        console.log(
            "Status:",
            response.status
        );

        if (!response.ok) {

            throw new Error(
                "No se pudieron cargar los tickets"
            );

        }

        const tickets =
            await response.json();

        console.log(
            "Tickets:",
            tickets
        );

        ticketsOriginales =
            tickets;

        mostrarTickets(
            tickets
        );

    } catch (error) {

        console.error(error);

        document.getElementById(
            "contenedorTickets"
        ).innerHTML = `

            <div class="ticket-row">

                <div class="ticket-info">

                    <strong>
                        Error al cargar tickets
                    </strong>

                </div>

            </div>

        `;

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
                        No hay tickets disponibles
                    </strong>

                </div>

            </div>

        `;

        return;

    }

    tickets.forEach(ticket => {

        const fila =
            document.createElement(
                "div"
            );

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

            <span>
                ${ticket.estadoTicket?.nombre || "N/D"}
            </span>

            <span>
                ${ticket.prioridad?.nombre || "N/D"}
            </span>

            <a href="detalle-ticket-tecnico.html?id=${ticket.id}">
                Ver →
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
                        .toUpperCase()
                        .includes(
                            estado
                                .toUpperCase()
                        );

                return (
                    coincideTexto
                    &&
                    coincideEstado
                );

            }
        );

    mostrarTickets(
        resultado
    );

}