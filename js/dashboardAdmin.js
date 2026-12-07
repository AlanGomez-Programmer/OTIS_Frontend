document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");
    
    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    const datos = await buscarDatos(correo, token);

    const nombre = document.querySelector(".rolUsuario");

    nombre.textContent = datos.nombre + " " + datos.apellido;
})