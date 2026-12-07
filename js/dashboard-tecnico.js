const API_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

    console.log("Dashboard Técnico cargado");

    cargarTickets();

});

async function cargarTickets() {

    try {

        const token =
            localStorage.getItem("token");

        console.log("TOKEN:", token);

        const response = await fetch(
            `${API_URL}/tickets`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log(
            "Status:",
            response.status
        );

        if (!response.ok) {

            const error =
                await response.text();

            console.log(error);

            throw new Error(
                "No se pudieron obtener los tickets"
            );

        }

        const tickets =
            await response.json();

        console.log(
            "Tickets:",
            tickets
        );

        actualizarResumen(tickets);

        mostrarTickets(tickets);

    } catch (error) {

        console.error(error);

        document.getElementById(
            "alertaTickets"
        ).textContent =
        "❌ Error al cargar tickets";

        document.getElementById(
            "proximoTicket"
        ).textContent =
        "No se pudo conectar";

    }

}

function actualizarResumen(tickets) {

    document.getElementById(
        "contadorTickets"
    ).textContent =
    `${tickets.length} tickets encontrados`;

    document.getElementById(
        "alertaTickets"
    ).textContent =
    `⚠️ ${tickets.length} tickets activos`;

    if (tickets.length > 0) {

        document.getElementById(
            "proximoTicket"
        ).textContent =
        `Próximo ticket: OT-${tickets[0].id}`;

    }

}

function mostrarTickets(tickets) {

    const tabla =
        document.getElementById(
            "tablaTickets"
        );

    tabla.innerHTML = "";

    tickets.forEach(ticket => {

        const fila =
            document.createElement("tr");

        fila.innerHTML = `

            <td>
                <strong>
                    ${ticket.titulo}
                </strong>
                <br>
                OT-${ticket.id}
            </td>

            <td>
                ${obtenerPrioridad(ticket.prioridad)}
            </td>

            <td>
                ${obtenerEstado(ticket.estadoTicket)}
            </td>

            <td>
                ${formatearFecha(
                    ticket.fechaCreacion
                )}
            </td>

            <td>
                <a href="detalle-ticket-tecnico.html?id=${ticket.id}">
                    Abrir →
                </a>
            </td>

        `;

        tabla.appendChild(fila);

    });

}

function obtenerPrioridad(prioridad) {

    switch (prioridad) {

        case 1: return "Baja";
        case 2: return "Media";
        case 3: return "Alta";
        case 4: return "Crítica";

        default:
            return "N/D";

    }

}

function obtenerEstado(estado) {

    switch (estado) {

        case 1: return "Abierto";
        case 2: return "En proceso";
        case 3: return "Resuelto";
        case 4: return "Cerrado";

        default:
            return "N/D";

    }

}

function formatearFecha(fecha) {

    return new Date(fecha)
        .toLocaleDateString(
            "es-GT"
        );

}