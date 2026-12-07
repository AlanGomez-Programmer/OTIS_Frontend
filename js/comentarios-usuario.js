document.addEventListener("DOMContentLoaded", async ()=>{

    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    const datos = await buscarDatos(correo, token);
    if (!datos || !datos.id) return;

    const tickets = await listaTicketsUsuario(token, datos.id);

    if (!Array.isArray(tickets)) {
        mostrarAlertaListaTicket("Error al cargar los tickets", "error");
        return;
    } else if (tickets.length === 0) {
        mostrarAlertaListaTicket("No tienes tickets registrados.", "aceptado");
        return;
    }

    const contenedor = document.querySelector("#listaComentarios");

    ordenarTicketsRecientes(tickets).forEach((ticket) => {
        contenedor.appendChild(crearDesplegableTicket(ticket, token, datos.id));
    });

})

function crearDesplegableTicket(ticket, token, idUsuario){
    const item = document.createElement("div");
    const cabecera = document.createElement("button");
    const info = document.createElement("div");
    const titulo = document.createElement("strong");
    const detalle = document.createElement("p");
    const estado = crearEtiquetaEstado(ticket);
    const flecha = document.createElement("span");
    const panel = document.createElement("div");

    item.classList.add("comentario-item");
    cabecera.classList.add("comentario-cabecera");
    cabecera.type = "button";
    info.classList.add("ticket-info");
    flecha.classList.add("comentario-flecha");
    panel.classList.add("comentario-panel");

    titulo.textContent = ticket.titulo;
    detalle.textContent = `${codigoTicket(ticket.id)} · ${ticket.categoria?.nombre ?? "Sin categoría"}`;
    flecha.textContent = "▾";

    info.append(titulo, detalle);
    cabecera.append(info, estado, flecha);
    item.append(cabecera, panel);

    let cargado = false;

    cabecera.addEventListener("click", async ()=>{
        const abierto = item.classList.toggle("abierto");

        if (abierto && !cargado) {
            cargado = true;
            await construirPanel(panel, ticket, token, idUsuario);
        }
    });

    return item;
}

async function construirPanel(panel, ticket, token, idUsuario){
    const lista = document.createElement("div");
    lista.classList.add("comentario-lista");

    const cargando = document.createElement("p");
    cargando.classList.add("comentarios-vacio");
    cargando.textContent = "Cargando comentarios...";
    lista.appendChild(cargando);
    panel.appendChild(lista);

    await cargarComentarios(token, ticket.id, lista, idUsuario);

    if (nombreEstado(ticket) === "CERRADA") {
        const cerrado = document.createElement("p");
        cerrado.classList.add("comentarios-vacio");
        cerrado.textContent = "Este ticket está cerrado, ya no se puede comentar.";
        panel.appendChild(cerrado);
        return;
    }

    panel.appendChild(crearFormularioComentario(ticket.id, token, idUsuario, lista));
}

function crearFormularioComentario(idTicket, token, idUsuario, lista){
    const form = document.createElement("div");
    const label = document.createElement("label");
    const textarea = document.createElement("textarea");
    const pie = document.createElement("div");
    const contador = document.createElement("small");
    const boton = document.createElement("button");
    const alerta = document.createElement("p");

    form.classList.add("comment-form");
    pie.classList.add("comentario-pie");
    alerta.classList.add("comentario-alerta");
    boton.classList.add("btn-crear");

    const idTextarea = `comentario-${idTicket}`;
    label.htmlFor = idTextarea;
    label.textContent = "Nuevo comentario";
    textarea.id = idTextarea;
    textarea.rows = 4;
    textarea.maxLength = MAX_COMENTARIO;
    textarea.placeholder = "Escribe aquí tu comentario...";
    boton.type = "button";
    boton.textContent = "Enviar comentario";

    conectarContador(textarea, contador);

    boton.addEventListener("click", async ()=>{
        await enviarComentario(token, idUsuario, idTicket, textarea, lista, alerta, boton);
    });

    pie.append(contador, boton);
    form.append(label, textarea, alerta, pie);
    return form;
}