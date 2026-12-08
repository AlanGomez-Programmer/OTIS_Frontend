const ID_ESTADO_ABIERTA = 1;

let ticketActual = null;
let idUsuarioAdmin = null;
let tecnicoActual = null;

document.addEventListener("DOMContentLoaded", async () => {

    const token = localStorage.getItem("token");
    const correo = localStorage.getItem("email");

    const datos = await buscarDatos(correo, token);
    idUsuarioAdmin = datos.id;

    await cargarTicket(token);

    if (!ticketActual) {
        return;
    }

    await cargarTecnicos(token);
    await cargarAsignacion(token);
    prepararReabrir(token);
    await cargarSeccionComentarios(token);

    document
        .querySelector("#btnAsignarTecnico")
        .addEventListener("click", asignarTicket);

    document
        .querySelector("#btnReasignar")
        .addEventListener("click", () => mostrarAsignacion(true));

    document
        .querySelector("#btnCancelarReasignar")
        .addEventListener("click", () => mostrarAsignacion(false));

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
    const nombrePrioridad = ticket.prioridad?.nombre || "N/D";
    prioridad.textContent = nombrePrioridad;
    prioridad.className = "etiqueta priority-" + nombrePrioridad;

    document.querySelector("#categoriaTicket").textContent = ticket.categoria?.nombre || "N/D";
    document.querySelector("#descripcionTicket").textContent = ticket.descripcion || "Sin descripción";
    document.querySelector("#fechaTicket").textContent = formatearFecha(ticket.fechaCreacion);

    // El estado se muestra como etiqueta, igual que la prioridad
    const nombreEstado = ticket.estadoTicket?.nombre || "N/D";
    const estado = document.querySelector("#estadoTicket");
    estado.textContent = nombreEstado.replace("_", " ");
    estado.className = "etiqueta status-" + nombreEstado;

}

// ----------------- REABRIR -----------------

function prepararReabrir(token) {

    const estado = ticketActual.estadoTicket?.nombre;

    // El botón solo aparece si el ticket ya está RESUELTA o CERRADA
    if (estado !== "RESUELTA" && estado !== "CERRADA") {
        return;
    }

    const fila = document.querySelector("#filaReabrir");
    const boton = document.querySelector("#btnReabrir");
    const alerta = document.querySelector("#alertaEstado");

    fila.style.display = "flex";

    boton.addEventListener("click", async () => {

        const confirmar = confirm("¿Quieres reabrir este ticket? Volverá al estado ABIERTA.");
        if (!confirmar) return;

        boton.disabled = true;

        const respuesta = await cambiarEstadoTicket(ticketActual.id, idUsuarioAdmin, ID_ESTADO_ABIERTA, token);

        if (!respuesta) {
            boton.disabled = false;
            mostrarAlertaComentario(alerta, "No se pudo reabrir el ticket", "error");
            return;
        }

        mostrarAlertaComentario(alerta, "Ticket reabierto", "aceptado");
        setTimeout(() => {
            window.location.reload();
        }, 1200);

    });

}

// ----------------- ASIGNACIÓN -----------------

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

async function cargarAsignacion(token) {

    const usuarios = await listaUsuarioTicket(token, ticketActual.id);

    tecnicoActual = Array.isArray(usuarios)
        ? usuarios.find(usuario => usuario.rol === "Tecnico") || null
        : null;

    if (tecnicoActual) {
        document.querySelector("#tecnicoAsignado").textContent =
            tecnicoActual.nombre + " " + tecnicoActual.apellido;
    }

    mostrarAsignacion(false);

}

// reasignando = true cuando se presionó "Reasignar"
function mostrarAsignacion(reasignando) {

    const filaTecnico = document.querySelector("#filaTecnicoAsignado");
    const bloqueSeleccion = document.querySelector("#bloqueSeleccion");
    const btnReasignar = document.querySelector("#btnReasignar");
    const btnCancelar = document.querySelector("#btnCancelarReasignar");
    const btnAsignar = document.querySelector("#btnAsignarTecnico");
    const etiquetaSelect = document.querySelector("#etiquetaSelect");
    const texto = document.querySelector("#textoAsignacion");
    const select = document.querySelector("#tecnicoSelect");

    select.value = "";

    // Sin técnico: se muestra directamente la lista para asignar
    if (!tecnicoActual) {
        filaTecnico.style.display = "none";
        bloqueSeleccion.style.display = "block";
        btnCancelar.style.display = "none";
        btnAsignar.textContent = "Asignar ticket";
        etiquetaSelect.textContent = "Técnico";
        texto.textContent = "Asigna el ticket a un técnico del equipo.";
        return;
    }

    // Con técnico: se muestra el técnico actual y el botón Reasignar
    filaTecnico.style.display = "flex";
    texto.textContent = "Este ticket ya tiene un técnico asignado.";

    if (reasignando) {
        btnReasignar.style.display = "none";
        bloqueSeleccion.style.display = "block";
        btnCancelar.style.display = "inline-flex";
        btnAsignar.textContent = "Confirmar reasignación";
        etiquetaSelect.textContent = "Nuevo técnico";
    } else {
        btnReasignar.style.display = "inline-flex";
        bloqueSeleccion.style.display = "none";
    }

}

async function asignarTicket() {

    const select = document.querySelector("#tecnicoSelect");
    const alerta = document.querySelector("#alertaAsignacion");
    const boton = document.querySelector("#btnAsignarTecnico");
    const idTecnico = select.value;

    if (!idTecnico) {
        mostrarAlertaComentario(alerta, "Selecciona un técnico", "error");
        return;
    }

    const mismoTecnico = tecnicoActual && String(tecnicoActual.id) === idTecnico;
    if (mismoTecnico && ticketActual.estadoTicket?.nombre === "ASIGNADA") {
        mostrarAlertaComentario(alerta, "Ese técnico ya está asignado a este ticket", "error");
        return;
    }

    const token = localStorage.getItem("token");

    boton.disabled = true;
    const respuesta = await asignarTecnicoTicket(ticketActual.id, idTecnico, token);

    if (!respuesta) {
        boton.disabled = false;
        mostrarAlertaComentario(alerta, "No se pudo asignar el técnico", "error");
        return;
    }

    mostrarAlertaComentario(alerta, tecnicoActual ? "Ticket reasignado" : "Ticket asignado", "aceptado");
    setTimeout(() => {
        window.location.reload();
    }, 1200);

}

// ----------------- COMENTARIOS -----------------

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
