const API_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

    console.log("DETALLE TICKET CARGADO");

    cargarDetalleTicket();

});

async function cargarDetalleTicket() {

    try {

        const parametros =
            new URLSearchParams(
                window.location.search
            );

        const idTicket =
            Number(
                parametros.get("id")
            );

        console.log(
            "ID Ticket:",
            idTicket
        );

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
                "No se pudo obtener el ticket"
            );

        }

        const tickets =
            await response.json();

        console.log(
            "Tickets:",
            tickets
        );

        const ticket =
            tickets.find(
                t => t.id === idTicket
            );

        console.log(
            "Ticket encontrado:",
            ticket
        );

        if (!ticket) {

            throw new Error(
                "Ticket no encontrado"
            );

        }

        mostrarTicket(ticket);

    } catch (error) {

        console.error(error);

        document.getElementById(
            "tituloTicket"
        ).textContent =
        "Error al cargar ticket";

    }

}

function mostrarTicket(ticket) {

    document.getElementById(
        "tituloTicket"
    ).textContent =
    ticket.titulo;

    document.getElementById(
        "codigoTicket"
    ).textContent =
    `OT-${ticket.id}`;

    document.getElementById(
        "prioridadTicket"
    ).textContent =
    ticket.prioridad?.nombre ||
    "N/D";

    document.getElementById(
        "categoriaTicket"
    ).textContent =
    ticket.categoria?.nombre ||
    "N/D";

    document.getElementById(
        "descripcionTicket"
    ).textContent =
    ticket.descripcion ||
    "Sin descripción";

    document.getElementById(
        "fechaTicket"
    ).textContent =
    formatearFecha(
        ticket.fechaCreacion
    );

    const estadoSelect =
        document.getElementById(
            "estadoTicket"
        );

    const estado =
        ticket.estadoTicket?.nombre;

    switch (estado) {

        case "ABIERTA":
            estadoSelect.value =
                "Abierto";
            break;

        case "EN_PROCESO":
            estadoSelect.value =
                "En proceso";
            break;

        case "RESUELTA":
            estadoSelect.value =
                "Resuelto";
            break;

        case "CERRADA":
            estadoSelect.value =
                "Cerrado";
            break;

        default:
            estadoSelect.value =
                "Abierto";

    }

}

function formatearFecha(fecha) {

    return new Date(fecha)
        .toLocaleDateString(
            "es-GT",
            {
                year: "numeric",
                month: "long",
                day: "numeric"
            }
        );

}