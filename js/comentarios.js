const MIN_COMENTARIO = 2;
const MAX_COMENTARIO = 300;
let temporizadorComentario;

async function cargarComentarios(token, idTicket, contenedor, idUsuario){
    contenedor.innerHTML = "";

    const comentarios = await listaComentariosTicket(token, idTicket);

    if (!Array.isArray(comentarios)) {
        const error = document.createElement("p");
        error.classList.add("comentarios-vacio");
        error.textContent = "No se pudieron cargar los comentarios.";
        contenedor.appendChild(error);
        return;
    }

    if (comentarios.length === 0) {
        const vacio = document.createElement("p");
        vacio.classList.add("comentarios-vacio");
        vacio.textContent = "Aún no hay comentarios en este ticket.";
        contenedor.appendChild(vacio);
        return;
    }

    comentarios.forEach((comentario) => {
        contenedor.appendChild(crearMensajeComentario(comentario, idUsuario));
    });
}

function crearMensajeComentario(comentario, idUsuario){
    const mensaje = document.createElement("div");
    const autor = document.createElement("strong");
    const contenido = document.createElement("p");
    const fecha = document.createElement("small");

    mensaje.classList.add("comment-message");

    const esMio = comentario.usuario?.id === idUsuario;
    if (esMio) {
        autor.textContent = "Tú";
    } else {
        mensaje.classList.add("support");
        const nombre = `${comentario.usuario?.nombre ?? ""} ${comentario.usuario?.apellido ?? ""}`.trim();
        const rol = comentario.usuario?.rol ? ` · ${comentario.usuario.rol}` : "";
        autor.textContent = (nombre || "Soporte") + rol;
    }

    contenido.textContent = comentario.contenido;
    fecha.textContent = formatearFecha(comentario.fechaCreacion);

    mensaje.append(autor, contenido, fecha);
    return mensaje;
}

function validarComentario(contenido){
    if (contenido === "") return "Debes escribir un comentario";
    if (contenido.length < MIN_COMENTARIO) return `El comentario debe tener al menos ${MIN_COMENTARIO} caracteres`;
    if (contenido.length > MAX_COMENTARIO) return `El comentario no puede pasar de ${MAX_COMENTARIO} caracteres`;
    return "";
}

async function enviarComentario(token, idUsuario, idTicket, textarea, contenedorLista, alerta, boton){
    const contenido = textarea.value.trim();

    const error = validarComentario(contenido);
    if (error !== "") {
        mostrarAlertaComentario(alerta, error, "error");
        return false;
    }

    const comentario = {
        contenido: contenido,
        usuarioId: idUsuario,
        ticketId: idTicket
    }

    boton.disabled = true;
    const respuesta = await crearComentario(comentario, token);
    boton.disabled = false;

    if (respuesta.error) {
        mostrarAlertaComentario(alerta, respuesta.error, "error");
        return false;
    }

    textarea.value = "";
    textarea.dispatchEvent(new Event("input"));
    mostrarAlertaComentario(alerta, "Comentario enviado", "aceptado");
    await cargarComentarios(token, idTicket, contenedorLista, idUsuario);
    return true;
}

function conectarContador(textarea, contador){
    const actualizar = () => {
        contador.textContent = `${textarea.value.trim().length}/${MAX_COMENTARIO}`;
    };
    textarea.addEventListener("input", actualizar);
    actualizar();
}

function mostrarAlertaComentario(texto, mensaje, tipo, duracion = 3000){

    texto.classList.remove("mostrar", "error", "aceptado");
    void  texto.offsetWidth;

    texto.textContent = mensaje;
    texto.classList.add("mostrar", tipo);

    clearTimeout(temporizadorComentario);
    temporizadorComentario = setTimeout(() =>{
        texto.classList.remove("mostrar", "error", "aceptado")
    }, duracion)
}