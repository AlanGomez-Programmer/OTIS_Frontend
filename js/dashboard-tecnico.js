const API_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

    console.log("Dashboard Técnico cargado");

    cargarTickets();

});

async function cargarTickets() {

    try {

        const token =
    localStorage.getItem("token");

const response = await fetch(
    `${API_URL}/tickets`,
    {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
);

        console.log("Status:", response.status);
        console.log("StatusText:", response.statusText);

        const texto = await response.text();

        console.log("Respuesta:", texto);

    } catch (error) {

        console.error("ERROR:", error);

    }

}


function actualizarResumen(tickets) {

    document.getElementById("contadorTickets")
        .textContent =
        `${tickets.length} tickets encontrados`;

    document.getElementById("alertaTickets")
        .textContent =
        `⚠️ ${tickets.length} tickets activos`;

    if (tickets.length > 0) {

        document.getElementById("proximoTicket")
            .textContent =
            `Próximo ticket: OT-${tickets[0].id}`;

    } else {

        document.getElementById("proximoTicket")
            .textContent =
            "No hay tickets registrados";

    }

}

function mostrarTickets(tickets) {

    const tabla =
        document.getElementById("tablaTickets");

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

                ${formatearFecha(ticket.fechaCreacion)}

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

        case 1:
            return "Baja";

        case 2:
            return "Media";

        case 3:
            return "Alta";

        case 4:
            return "Crítica";

        default:
            return "Sin prioridad";

    }

}

function obtenerEstado(estado) {

    switch (estado) {

        case 1:
            return "Abierto";

        case 2:
            return "En proceso";

        case 3:
            return "Resuelto";

        case 4:
            return "Cerrado";

        default:
            return "Sin estado";

    }

}

function formatearFecha(fecha) {

    return new Date(fecha)
        .toLocaleDateString("es-GT");

}