const API_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

    if (typeof sesionValida === "function" && !sesionValida()) {
        cerrarSesion();
        return;
    }

    if (typeof validarVentanaUsuario === "function") {
        validarVentanaUsuario(localStorage.getItem("rol"), "Tecnico");
    }

    const nombreEl = document.getElementById("nombreUsuario");
    const correo = localStorage.getItem("email");
    if (nombreEl && correo) {
        nombreEl.textContent = correo;
    }

    cargarTickets();

});

async function cargarTickets() {

    const alerta = document.getElementById("alertaTickets");
    const proximo = document.getElementById("proximoTicket");
    const contador = document.getElementById("contadorTickets");

    try {

        const token = localStorage.getItem("token");

        if (!token) {
            alerta.textContent = "Sesión no iniciada";
            proximo.textContent = "Inicia sesión para consultar los tickets.";
            contador.textContent = "Sin sesión";
            return;
        }

        let response = await fetch(`${API_URL}/tickets`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        if (response.status === 403) {
            response = await fetch(`${API_URL}/tickets/asignados`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        }

        if (!response.ok) {
            let detalle = "";
            try {
                const body = await response.json();
                detalle = body.message || "";
            } catch (_) {}

            if (response.status === 401 || response.status === 403) {
                throw new Error(`AUTH:${detalle || response.status}`);
            }
            throw new Error(`HTTP:${detalle || response.status}`);
        }

        const tickets = await response.json();

        actualizarResumen(tickets);

        mostrarTickets(tickets);

    } catch (error) {

        console.error(error);

        if (error.message.startsWith("AUTH:")) {
            alerta.textContent = "Sesión expirada o sin permisos";
            proximo.textContent = error.message.replace("AUTH:", "") || "Vuelve a iniciar sesión para ver los tickets.";
            contador.textContent = "Acceso denegado";
        } else if (error.message.startsWith("HTTP:")) {
            alerta.textContent = "Error al cargar tickets";
            proximo.textContent = `El servidor respondió: ${error.message.replace("HTTP:", "")}`;
            contador.textContent = "Error del servidor";
        } else {
            alerta.textContent = "Error de conexión";
            proximo.textContent = "No se pudo conectar con el servidor (http://localhost:8080).";
            contador.textContent = "Sin conexión";
        }

    }

}

function actualizarResumen(tickets) {

    document.getElementById("contadorTickets").textContent =
        `${tickets.length} ticket(s) encontrado(s)`;

    document.getElementById("alertaTickets").textContent =
        `${tickets.length} ticket(s) activo(s)`;

    if (tickets.length > 0) {
        document.getElementById("proximoTicket").textContent =
            `Próximo ticket: OT-${tickets[0].id}`;
    } else {
        document.getElementById("proximoTicket").textContent =
            "No hay tickets pendientes en tu cola.";
    }

}

function mostrarTickets(tickets) {

    const tabla = document.getElementById("tablaTickets");

    tabla.innerHTML = "";

    tickets.forEach(ticket => {

        const fila = document.createElement("tr");
        const prioridad = typeof ticket.prioridad === "string"
            ? ticket.prioridad
            : ticket.prioridad?.nombre || "N/D";
        const estado = typeof ticket.estadoTicket === "string"
            ? ticket.estadoTicket
            : ticket.estadoTicket?.nombre || "N/D";

        fila.innerHTML = `
            <td>
                <strong>${ticket.titulo}</strong>
                <br>
                OT-${ticket.id}
            </td>
            <td>
                <span class="priority-${prioridad}">${prioridad}</span>
            </td>
            <td>
                <span class="status-${estado}">${estado.replace("_", " ")}</span>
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

function formatearFecha(fecha) {
    if (!fecha) return "N/D";
    return new Date(fecha).toLocaleDateString("es-GT");
}
