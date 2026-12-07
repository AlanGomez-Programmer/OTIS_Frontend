let ticketsUsuario = [];
let tecnicosTickets = {};

document.addEventListener("DOMContentLoaded", async ()=>{

    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    const datos = await buscarDatos(correo, token);
    if (!datos || !datos.id) return;

    await listarEstadosFiltro(token);

    const tickets = await listaTicketsUsuario(token, datos.id);

    if (!Array.isArray(tickets)) {
        mostrarAlertaListaTicket("Error al cargar los tickets", "error");
        return;
    }

    ticketsUsuario = ordenarTicketsRecientes(tickets);
    tecnicosTickets = await obtenerTecnicosTickets(token, ticketsUsuario);

    const filtro = document.querySelector("#filtroEstado");
    mostrarTicketsFiltrados(filtro.value);

    filtro.addEventListener("change", ()=>{
        mostrarTicketsFiltrados(filtro.value);
    });

})

async function listarEstadosFiltro(token){
    const filtro = document.querySelector("#filtroEstado");

    const estados = await listaEstados(token);

    estados.forEach((estado) => {
        const option = document.createElement("option");
        option.value = estado.nombre;
        option.textContent = NOMBRES_ESTADO[estado.nombre] ?? estado.nombre;
        filtro.appendChild(option);
    })
}

function mostrarTicketsFiltrados(estado){
    const contenedor = document.querySelector("#listaTickets");
    const contador = document.querySelector("#contadorTickets");

    const filtrados = estado === ""
        ? ticketsUsuario
        : ticketsUsuario.filter((ticket) => nombreEstado(ticket) === estado);

    contenedor.innerHTML = "";
    contador.textContent = `${filtrados.length} ticket(s)`;

    if (filtrados.length === 0) {
        mostrarAlertaListaTicket(
            ticketsUsuario.length === 0 ? "No tienes tickets registrados." : "No hay tickets con ese estado.",
            "aceptado"
        );
        return;
    }

    document.querySelector("#mensaje p").classList.remove("mostrar", "error", "aceptado");

    filtrados.forEach((item) => {
        contenedor.appendChild(crearFilaTicket(item, tecnicosTickets[item.id]));
    });
}