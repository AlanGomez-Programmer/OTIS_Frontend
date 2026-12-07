document.addEventListener("DOMContentLoaded", async ()=>{
    
    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token"); 

    // Listar
    await listarCategorias(token);
    await listarPrioridades(token);

})


async function listarCategorias(token){
    const listaDesplegableCategorias = document.querySelector("#categorias");

    const categorias = await listaCategorias(token);
    
    categorias.forEach((clave) => {
        const option = document.createElement("option");
        option.value = clave.id;
        option.textContent = clave.nombre;
        listaDesplegableCategorias.appendChild(option);
    })
}


async function listarPrioridades(token){
    const listaDesplegableCategorias = document.querySelector("#prioridades");

    const prioridades = await listaPrioridades(token);
    
    prioridades.forEach((clave) => {
        const option = document.createElement("option");
        option.value = clave.id;
        option.textContent = clave.nombre;
        listaDesplegableCategorias.appendChild(option);
    })
}
 
const crear = document.querySelector("#btnCrearTicket");
let temporizador;

crear.addEventListener("click", async ()=> {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Usuario");

    const titulo = document.querySelector("#titulo").value.trim();
    const categoria = Number(document.querySelector("#categorias").value);
    const prioridad = Number(document.querySelector("#prioridades").value);
    const descripcion = document.querySelector("#descripcion").value.trim();
    
    const validar =  mostrarErrores(titulo, categoria, prioridad, descripcion);
    if (validar == false) return;

    const token = localStorage.getItem("token");
    const correo = localStorage.getItem("email");

    const data = await buscarDatos(correo, token);
    const id = data.id;
    
    const ticket = {
        titulo: titulo,
        descripcion: descripcion,
        categoriaId: categoria,
        prioridadId: prioridad
    }

    const respuesta = await crearTicket(id, ticket, token);

    if(respuesta != null){
        mostrarAlertaTicket("Ticket Creado", "aceptado")
        limpiarFormulario();
        setTimeout(()=>{
            window.location.href = `datalle-ticket-usuario.html?id=${respuesta.id}`;
        }, 2000);
    }

}) 

function mostrarErrores(titulo, categoria, prioridad, descripcion){
    // DOM para los errores
    const tituloVacio = document.querySelector("#errorTitulo");
    const noCategoria = document.querySelector("#errorCategoria");
    const noPrioridad = document.querySelector("#errorPrioridad");
    const descripcionVacia = document.querySelector("#errorDescripcion");

    let tCorrecto = true;
    let ncCorrecto = true;
    let npCorrecto = true;
    let dCorrecto = true;

    if (titulo == ""){  tituloVacio.textContent = "Debes de agregar titulo"; tCorrecto = false}
    if (categoria == 0){ noCategoria.textContent = "Debes de elegir una categoria"; ncCorrecto = false}
    if (prioridad == 0){ noPrioridad.textContent = "Debes de elegir la prioridad"; npCorrecto = false}
    if (descripcion == "") { descripcionVacia.textContent = "Debes de agregar la descripción"; dCorrecto = false}
  
    clearTimeout(temporizador);
    temporizador = setTimeout(()=>{
        tituloVacio.textContent = "";
        noCategoria.textContent = "";
        noPrioridad.textContent = "";
        descripcionVacia.textContent = "";
    }, 3000);

    return tCorrecto && ncCorrecto && npCorrecto && dCorrecto;
}

function mostrarAlertaTicket(mensaje, tipo, duracion = 3000){

    const contenedorMensaje = document.querySelector(".info");
    const texto = contenedorMensaje.querySelector("p"); 

    texto.classList.remove("mostrar", "error", "aceptado");
    void  texto.offsetWidth;

    texto.textContent = mensaje;
    texto.classList.add("mostrar", tipo);

    clearTimeout(temporizador);
    temporizador = setTimeout(() =>{
        texto.classList.remove("mostrar", "error", "aceptado")
    }, duracion)

}

function limpiarFormulario(){
    document.querySelector("#titulo").value = "";
    document.querySelector("#categorias").value = "";
    document.querySelector("#prioridades").value = "";
    document.querySelector("#descripcion").value = "";
}

const cancelar = document.querySelector(".btn-cancelar");
cancelar.addEventListener("click", ()=>{
    window.location.href = "dashboard-usuario.html";
})