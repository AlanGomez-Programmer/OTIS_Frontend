document.addEventListener("DOMContentLoaded", async () => {

    protegerPagina();
    const rol = localStorage.getItem("rol");
    validarVentanaUsuario(rol, "Admin");

    const token = localStorage.getItem("token");

    

    const totalUsuarios = document.querySelector("#cantidadUsuarios");
    const totalTecnicos = document.querySelector("#cantidadTecnicos");


    const respuestaUsuarios = await listaUsuarios(token); 
    const respuestaTecnicos = await listaTecnicos(token);


    const totalU = respuestaUsuarios.length;
    const totalT = respuestaTecnicos.length;

    
    totalUsuarios.textContent = totalU;
    totalTecnicos.textContent = totalT;
})