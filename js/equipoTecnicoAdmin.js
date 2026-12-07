document.addEventListener("DOMContentLoaded", async () => {

    const token = localStorage.getItem("token");

    const tecnicos = await listaTecnicos(token);
    const contenedor = document.querySelector("#contenedorTecnicos");

    if (!tecnicos || tecnicos.length === 0) {

        contenedor.innerHTML = `
            <div class="ticket-row">
                <div class="ticket-info">
                    <strong>No hay tecnicos registrados</strong>
                </div>
            </div>
        `;

        return;
    }

    for (const tecnico of tecnicos) {

        const tickets = await listarTicketsUsuario(token, tecnico.id);
        const totalTickets = (tickets || []).length;

        const fila = document.createElement("div");
        fila.classList.add("ticket-row");

        const estado = tecnico.activo
            ? '<span class="status-proceso">Activo</span>'
            : '<span class="status-cerrado">Inactivo</span>';

        fila.innerHTML = `
            <div class="ticket-info">
                <strong>${tecnico.nombre} ${tecnico.apellido}</strong>
                <p>${tecnico.correoElectronico}</p>
            </div>
            ${estado}
            <span>${totalTickets} tickets</span>
            <a href="tickets-admin.html">
                Ver →
            </a>
        `;

        contenedor.appendChild(fila);

    }

})
