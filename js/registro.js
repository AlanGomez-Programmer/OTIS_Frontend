const API_URL = "http://localhost:8080";
let temporizadorAlerta;

document.addEventListener("DOMContentLoaded", () => {

    const formRegistro =
        document.getElementById("formRegistro");

    formRegistro.addEventListener(
        "submit",
        registrarUsuario
    );

});

function mostrarAlerta(mensaje, tipo, duracion = 4000) {
    const contenedor = document.querySelector(".info");
    if (!contenedor) return;

    const texto = contenedor.querySelector("p");
    texto.classList.remove("mostrar", "error", "aceptado");
    void texto.offsetWidth;

    texto.textContent = mensaje;
    texto.classList.add("mostrar", tipo);

    clearTimeout(temporizadorAlerta);
    if (duracion > 0) {
        temporizadorAlerta = setTimeout(() => {
            texto.classList.remove("mostrar", "error", "aceptado");
        }, duracion);
    }
}

async function registrarUsuario(event){

    event.preventDefault();

    const nombre =
        document.getElementById("nombre").value.trim();

    const apellido =
        document.getElementById("apellido").value.trim();

    const correoElectronico =
        document.getElementById("correoElectronico").value.trim();

    const contrasena =
        document.getElementById("contrasena").value.trim();

    const confirmarContrasena =
        document.getElementById("confirmPassword").value.trim();

    const submitBtn = event.target.querySelector('button[type="submit"]');

    if(
        !nombre ||
        !apellido ||
        !correoElectronico ||
        !contrasena
    ){
        mostrarAlerta("Por favor completa todos los campos para continuar.", "error");
        return;
    }

    if(contrasena !== confirmarContrasena){
        mostrarAlerta("Las contraseñas no coinciden. Verifica e intenta de nuevo.", "error");
        return;
    }

    const usuario = {

        nombre,
        apellido,
        correoElectronico,
        contrasena

    };

    try{
        if (submitBtn) submitBtn.disabled = true;

        const response = await fetch(
            `${API_URL}/auth/registro`,
            {
                method: "POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body: JSON.stringify(usuario)
            }
        );

        if(response.ok){
            mostrarAlerta("¡Cuenta creada correctamente! Redirigiendo al inicio de sesión...", "aceptado", 0);
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1800);
        }else{
            const error = await response.text();
            mostrarAlerta(error || "No se pudo completar el registro. Intenta nuevamente.", "error");
            if (submitBtn) submitBtn.disabled = false;
        }

    }catch(error){

        console.error(error);
        mostrarAlerta("No pudimos conectar con el servidor. Intenta en unos momentos.", "error");
        if (submitBtn) submitBtn.disabled = false;

    }

}
