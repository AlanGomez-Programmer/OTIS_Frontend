document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");

    const token = localStorage.getItem("token");

    //ESTADO
    const totalUsuarios = document.querySelector("#cantidadUsuarios");
    const respuestaUsuarios = await listaUsuarios(token); 
    const total = respuestaUsuarios.length;
    totalUsuarios.textContent = total;
})