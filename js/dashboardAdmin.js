document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");


    const cerrarSesionBtn = document.querySelector("#cerrarSesion");
    if (cerrarSesionBtn) {
        cerrarSesionBtn.addEventListener("click", (e)=>{
            e.preventDefault();
            cerrarSesion();
        })
    }

    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    const datos = await buscarDatos(correo, token);

    const nombre = document.querySelector(".rolUsuario");

    nombre.textContent = datos.nombre + " " + datos.apellido;

    //TICKETS
    const contenedor = document.querySelector("#contenedorPorAsignar");
    const totalTicketsActivos = document.querySelector("#totalTicketsActivos");
    const ticketsSinAsignar = document.querySelector("#ticketsSinAsignar");
    const verTodosTickets = document.querySelector("#verTodosTickets");

    const respuesta = await listaTickets(token);
    const respuestaAbiertos = await listaTicketsAbiertos(token);

    const total = respuesta.length;
    const totalAbiertos = respuestaAbiertos.length;

    totalTicketsActivos.textContent = total;
    ticketsSinAsignar.textContent = totalAbiertos;
    verTodosTickets.textContent = "Ver los " + totalAbiertos + " tickets";

    verTodosTickets.addEventListener("click", () => {
        window.location.href = "tickets-admin.html";
    });

    respuestaAbiertos.forEach(ticket => {

        const fila = document.createElement("div");
        fila.classList.add("admin-ticket");

        const clasePrioridad = clasePrioridadTicket(ticket.prioridad?.nombre);

        fila.innerHTML = `
            <div>
                <strong>${ticket.titulo}</strong>
                <p>
                    OT-${ticket.id} · ${ticket.categoria?.nombre || "N/D"} · ${formatearFecha(ticket.fechaCreacion)}
                </p>
            </div>
            <div class="ticket-actions">
                <span class="${clasePrioridad}">
                    ${ticket.prioridad?.nombre || "N/D"}
                </span>
                <button class="assign-btn" data-id="${ticket.id}">
                    Asignar
                </button>
            </div>
        `;

        contenedor.appendChild(fila);
    });

    contenedor.addEventListener("click", (evento) => {

        const boton = evento.target.closest(".assign-btn");

        if (boton) {
            window.location.href = "detalle-ticket-admin.html?id=" + boton.dataset.id;
        }

    });

})

function clasePrioridadTicket(prioridad) {

    switch (prioridad) {
        case "ALTA":
        case "CRITICA":
            return "priority-alta";
        case "MEDIA":
            return "priority-media";
        default:
            return "priority-baja";
    }

}

function formatearFecha(fecha) {

    return new Date(fecha).toLocaleDateString("es-GT", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}
