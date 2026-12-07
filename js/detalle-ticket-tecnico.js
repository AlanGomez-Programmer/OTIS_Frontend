const API_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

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

        const ticket =
            tickets.find(
                t => t.id === idTicket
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

    if (
        estado === "ABIERTA"
    ) {

        estadoSelect.value =
            "Abierto";

    }

    if (
        estado === "EN_PROCESO"
    ) {

        estadoSelect.value =
            "En proceso";

    }

    if (
        estado === "RESUELTA"
    ) {

        estadoSelect.value =
            "Resuelto";

    }

    if (
        estado === "CERRADA"
    ) {

        estadoSelect.value =
            "Cerrado";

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