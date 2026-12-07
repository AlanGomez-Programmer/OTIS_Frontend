let ticketActual = null;
let idUsuarioAdmin = null;

document.addEventListener("DOMContentLoaded", async () => {

    const token = localStorage.getItem("token");
    const correo = localStorage.getItem("email");

    const datos = await buscarDatos(correo, token);
    idUsuarioAdmin = datos.id;

    await cargarTicket(token);
    await cargarTecnicos(token);

    if (ticketActual) {
        await cargarSeccionComentarios(token);
    }

    document
        .querySelector("#btnAsignarTecnico")
        .addEventListener("click", asignarTicket);

    document
        .querySelector("#estadoTicket")
        .addEventListener("change", cambiarEstado);

})

async function cargarTicket(token) {

    const parametros = new URLSearchParams(window.location.search);
    const idTicket = Number(parametros.get("id"));

    const tickets = await listaTickets(token);
    const ticket = (tickets || []).find(t => t.id === idTicket);

    if (!ticket) {
        document.querySelector("#tituloTicket").textContent = "Ticket no encontrado";
        return;
    }

    ticketActual = ticket;
    mostrarTicket(ticket);

}

function mostrarTicket(ticket) {

    document.querySelector("#tituloTicket").textContent = ticket.titulo;
    document.querySelector("#codigoTicket").textContent = "OT-" + ticket.id;

    const prioridad = document.querySelector("#prioridadTicket");
    prioridad.textContent = ticket.prioridad?.nombre || "N/D";
    prioridad.className = clasePrioridadTicket(ticket.prioridad?.nombre);

    document.querySelector("#categoriaTicket").textContent = ticket.categoria?.nombre || "N/D";
    document.querySelector("#descripcionTicket").textContent = ticket.descripcion || "Sin descripción";
    document.querySelector("#fechaTicket").textContent = formatearFecha(ticket.fechaCreacion);

    const estadoSelect = document.querySelector("#estadoTicket");
    estadoSelect.value = ticket.estadoTicket?.id || 1;

}

async function cargarSeccionComentarios(token) {

    const contenedor = document.querySelector("#listaComentariosTicket");

    await cargarComentarios(token, ticketActual.id, contenedor, idUsuarioAdmin);
    prepararFormularioComentario(token, contenedor);

}

function prepararFormularioComentario(token, contenedor) {

    const form = document.querySelector("#formComentario");
    const textarea = document.querySelector("#nuevoComentario");
    const contador = document.querySelector("#contadorComentario");
    const boton = document.querySelector("#btnEnviarComentario");
    const alerta = document.querySelector("#alertaComentario");

    if (ticketActual.estadoTicket?.nombre === "CERRADA") {

        form.innerHTML = "";

        const cerrado = document.createElement("p");
        cerrado.classList.add("comentarios-vacio");
        cerrado.textContent = "Este ticket está cerrado, ya no se puede comentar.";

        form.appendChild(cerrado);
        return;
    }

    conectarContador(textarea, contador);

    boton.addEventListener("click", async () => {
        await enviarComentario(token, idUsuarioAdmin, ticketActual.id, textarea, contenedor, alerta, boton);
    });

}

async function cargarTecnicos(token) {

    const tecnicos = await listaTecnicos(token);
    const select = document.querySelector("#tecnicoSelect");

    (tecnicos || []).forEach(tecnico => {

        const option = document.createElement("option");
        option.value = tecnico.id;
        option.textContent = tecnico.nombre + " " + tecnico.apellido;

        select.appendChild(option);

    });

}

async function asignarTicket() {

    const select = document.querySelector("#tecnicoSelect");
    const idTecnico = select.value;

    if (!idTecnico) {
        return;
    }

    const token = localStorage.getItem("token");

    const respuesta = await asignarTecnicoTicket(ticketActual.id, idTecnico, token);

    if (respuesta) {
        window.location.reload();
    }

}

async function cambiarEstado() {

    const estadoSelect = document.querySelector("#estadoTicket");
    const idEstado = estadoSelect.value;

    if (!ticketActual || idEstado === String(ticketActual.estadoTicket?.id)) {
        return;
    }

    const token = localStorage.getItem("token");

    await cambiarEstadoTicket(ticketActual.id, idUsuarioAdmin, idEstado, token);

}
