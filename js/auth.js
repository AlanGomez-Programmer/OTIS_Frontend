const RUTA_API = "http://localhost:8080/auth"

function guardarSesion(data){
    const venceEn = Date.now() + data.expiresIn;
    localStorage.setItem("token", data.token);
    localStorage.setItem("venceEn", venceEn);
    localStorage.setItem("email", data.email);
    localStorage.setItem("rol", data.rol);
}


function cerrarSesion(){
    localStorage.clear();
    const rutaLogin = window.location.pathname.includes("/views/user/")
        ? "../../Login.html"
        : "Login.html";
    window.location.href = rutaLogin;
}

function sesionValida(){
    const token = localStorage.getItem("token");
    const venceEn = Number(localStorage.getItem("venceEn"));
    return token && Date.now() < venceEn;
}

function protegerPagina(){
    if(!sesionValida()){
        cerrarSesion();
    }
}

function validarVentanaUsuario(rol, rolPermitido){
    if (rol === rolPermitido){
        console.log("Acceso permitido");
    } else {
        const rutaLogin = window.location.pathname.includes("/views/user/")
            ? "../../Login.html"
            : "Login.html";
        window.location.href = rutaLogin;
    }
}