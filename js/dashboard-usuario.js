const NOMBRES_ESTADO = {
    ABIERTA: "Abierta",
    ASIGNADA: "Asignada",
    EN_PROCESO: "En proceso",
    RESUELTA: "Resuelta",
    CERRADA: "Cerrada"
};

document.addEventListener("DOMContentLoaded", async ()=>{

    if (!sesionValida()) {
        cerrarSesion();
        return;
    }
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Usuario");


    const cerrarSesionBtn = document.querySelector("#cerrarSesion");
    if (cerrarSesionBtn) {
        cerrarSesionBtn.addEventListener("click", (e)=>{
            e.preventDefault();
            cerrarSesion();
        });
    }

    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    const datos = await buscarDatos(correo, token);
    if (!datos || !datos.id) return;

    document.querySelectorAll(".nombreUsuario").forEach((nombre)=>{
        nombre.textContent = datos.nombre + " " + datos.apellido;
    });

    if (document.querySelector("#ticketsDashboard")) {
        await listarTickets(token, datos.id);
    }

})

async function listarTickets(token, idUsuario) {

    const contenedor = document.querySelector("#ticketsDashboard");

    const tickets = await listaTicketsUsuario(token, idUsuario);

    if (!Array.isArray(tickets)) {
        mostrarAlertaListaTicket("Error al cargar los tickets", "error");
        return;
    } else if (tickets.length === 0) {
        mostrarAlertaListaTicket("No tienes tickets registrados.", "aceptado");
        return;
    }

    const tecnicos = await obtenerTecnicosTickets(token, tickets);

    contenedor.innerHTML = "";
    ordenarTicketsRecientes(tickets).forEach((item) => {
        contenedor.appendChild(crearFilaTicket(item, tecnicos[item.id]));
    });
}

function crearFilaTicket(item, tecnico = "Sin asignar"){
    const ticketRow = document.createElement("div");
    const ticketInfo = document.createElement("div");
    const ticketTitulo = document.createElement("strong");
    const ticketCategoria = document.createElement("p");
    const ticketEstado = crearEtiquetaEstado(item);
    const ticketTecnico = document.createElement("span");
    const ticketDetalle = document.createElement("a");

    ticketRow.classList.add("ticket-row");
    ticketInfo.classList.add("ticket-info");

    ticketTitulo.textContent = item.titulo;
    ticketCategoria.textContent = `${codigoTicket(item.id)} · ${item.categoria?.nombre ?? "Sin categoría"} · ${formatearFecha(item.fechaCreacion, false)}`;

    ticketInfo.append(ticketTitulo, ticketCategoria);

    ticketTecnico.textContent = tecnico;
    ticketDetalle.href = `datalle-ticket-usuario.html?id=${item.id}`;
    ticketDetalle.textContent = "Ver detalle →";

    ticketRow.append(ticketInfo, ticketEstado, ticketTecnico, ticketDetalle);
    return ticketRow;
}

function crearEtiquetaEstado(ticket){
    const estado = nombreEstado(ticket);
    const etiqueta = document.createElement("span");
    etiqueta.classList.add("etiqueta", `status-${estado}`);
    etiqueta.textContent = NOMBRES_ESTADO[estado] ?? estado;
    return etiqueta;
}

function nombreEstado(ticket){
    return typeof ticket.estadoTicket === "string"
        ? ticket.estadoTicket
        : ticket.estadoTicket?.nombre ?? "Sin estado";
}

async function obtenerTecnicosTickets(token, tickets){
    const tecnicos = {};

    await Promise.all(tickets.map(async (ticket)=>{
        tecnicos[ticket.id] = await obtenerTecnico(token, ticket.id);
    }));

    return tecnicos;
}

async function obtenerTecnico(token, idTicket){
    const usuarios = await listaUsuarioTicket(token, idTicket);
    if (!Array.isArray(usuarios)) return "Sin asignar";

    const tecnico = usuarios.find((usuario) => usuario.rol === "Tecnico");
    return tecnico ? tecnico.nombre + " " + tecnico.apellido : "Sin asignar";
}

function ordenarTicketsRecientes(tickets){
    return [...tickets].sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));
}

function codigoTicket(id){
    return "OT-" + String(id).padStart(4, "0");
}

function formatearFecha(fecha, conHora = true){
    if (!fecha) return "";
    const f = new Date(fecha);
    const dia = String(f.getDate()).padStart(2, "0");
    const mes = String(f.getMonth() + 1).padStart(2, "0");
    const texto = `${dia}/${mes}/${f.getFullYear()}`;

    if (!conHora) return texto;

    const hora = String(f.getHours()).padStart(2, "0");
    const minutos = String(f.getMinutes()).padStart(2, "0");
    return `${texto} - ${hora}:${minutos}`;
}

function mostrarAlertaListaTicket(mensaje, tipo){

    const contenedorMensaje = document.querySelector("#mensaje");
    if (!contenedorMensaje) return;
    const texto = contenedorMensaje.querySelector("p");

    texto.classList.remove("mostrar", "error", "aceptado");
    void  texto.offsetWidth;

    texto.textContent = mensaje;
    texto.classList.add("mostrar", tipo);

}