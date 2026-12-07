const ID_ESTADO_RESUELTA = 4;

document.addEventListener("DOMContentLoaded", async ()=>{

    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    const idTicket = Number(new URLSearchParams(window.location.search).get("id"));
    if (!idTicket) {
        mostrarAlertaListaTicket("No se indicó el ticket. Regresa a Mis solicitudes.", "error");
        return;
    }

    const datos = await buscarDatos(correo, token);
    if (!datos || !datos.id) return;

    // El usuario solo puede ver sus propios tickets
    const tickets = await listaTicketsUsuario(token, datos.id);
    const ticket = Array.isArray(tickets) ? tickets.find((t) => t.id === idTicket) : null;

    if (!ticket) {
        mostrarAlertaListaTicket("No se encontró el ticket o no te pertenece.", "error");
        return;
    }

    await mostrarDetalle(ticket, token);

    const lista = document.querySelector("#listaComentariosTicket");
    await cargarComentarios(token, ticket.id, lista, datos.id);

    prepararFormulario(ticket, token, datos.id, lista);
    prepararBotonResolver(ticket, token, datos.id);

})

async function mostrarDetalle(ticket, token){
    document.querySelector("#tituloTicket").textContent = ticket.titulo;
    document.querySelector("#codigoTicket").textContent = `Ticket ${codigoTicket(ticket.id)}`;
    document.querySelector("#categoriaTicket").textContent = ticket.categoria?.nombre ?? "Sin categoría";
    document.querySelector("#fechaTicket").textContent = formatearFecha(ticket.fechaCreacion);
    document.querySelector("#actualizacionTicket").textContent = formatearFecha(ticket.fechaActualizacion);
    document.querySelector("#descripcionTicket").textContent = ticket.descripcion;

    const estado = document.querySelector("#estadoTicket");
    const nombre = nombreEstado(ticket);
    estado.className = `etiqueta status-${nombre}`;
    estado.textContent = NOMBRES_ESTADO[nombre] ?? nombre;

    const prioridad = document.querySelector("#prioridadTicket");
    const nombrePrioridad = ticket.prioridad?.nombre ?? "Sin prioridad";
    prioridad.className = `etiqueta priority-${nombrePrioridad}`;
    prioridad.textContent = nombrePrioridad.charAt(0) + nombrePrioridad.slice(1).toLowerCase();

    document.querySelector("#tecnicoTicket").textContent = await obtenerTecnico(token, ticket.id);
}

function prepararFormulario(ticket, token, idUsuario, lista){
    const form = document.querySelector("#formComentario");
    const textarea = document.querySelector("#nuevoComentario");
    const contador = document.querySelector("#contadorComentario");
    const boton = document.querySelector("#btnEnviarComentario");
    const alerta = document.querySelector("#alertaComentario");

    if (nombreEstado(ticket) === "CERRADA") {
        form.innerHTML = "";
        const cerrado = document.createElement("p");
        cerrado.classList.add("comentarios-vacio");
        cerrado.textContent = "Este ticket está cerrado, ya no se puede comentar.";
        form.appendChild(cerrado);
        return;
    }

    conectarContador(textarea, contador);

    boton.addEventListener("click", async ()=>{
        await enviarComentario(token, idUsuario, ticket.id, textarea, lista, alerta, boton);
    });
}

function prepararBotonResolver(ticket, token, idUsuario){
    const boton = document.querySelector("#btnResolver");
    const estado = nombreEstado(ticket);

    // El usuario confirma la solución cuando el técnico ya tomó el ticket
    if (estado !== "ASIGNADA" && estado !== "EN_PROCESO") {
        boton.style.display = "none";
        return;
    }

    boton.style.display = "inline-block";

    boton.addEventListener("click", async ()=>{
        const confirmar = confirm("¿Confirmas que tu problema fue resuelto? El ticket se cerrará.");
        if (!confirmar) return;

        boton.disabled = true;
        const respuesta = await cambiarEstadoTicket(token, ticket.id, idUsuario, ID_ESTADO_RESUELTA);

        if (respuesta.error) {
            boton.disabled = false;
            mostrarAlertaListaTicket(respuesta.error, "error");
            return;
        }

        mostrarAlertaListaTicket("Ticket marcado como resuelto y cerrado.", "aceptado");
        setTimeout(()=>{
            window.location.reload();
        }, 1500);
    });
}