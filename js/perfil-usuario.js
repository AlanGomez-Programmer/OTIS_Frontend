document.addEventListener("DOMContentLoaded", async ()=>{

    const correo = localStorage.getItem("email");
    const token = localStorage.getItem("token");

    const datos = await buscarDatos(correo, token);
    if (!datos || !datos.id) return;

    document.querySelector("#perfilCorreo").textContent = datos.correoElectronico;
    document.querySelector("#perfilRol").textContent = datos.rol ?? localStorage.getItem("rol");

})