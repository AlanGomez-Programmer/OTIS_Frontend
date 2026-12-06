const API_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

    const formRegistro =
        document.getElementById("formRegistro");

    formRegistro.addEventListener(
        "submit",
        registrarUsuario
    );

});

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
        document.getElementById("confirmarContrasena").value.trim();

    if(
        !nombre ||
        !apellido ||
        !correoElectronico ||
        !contrasena
    ){
        alert("Todos los campos son obligatorios");
        return;
    }

    if(contrasena !== confirmarContrasena){

        alert("Las contraseñas no coinciden");
        return;

    }

    const usuario = {

        nombre,
        apellido,
        correoElectronico,
        contrasena

    };

    try{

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

            alert("Usuario registrado correctamente");

            window.location.href = "login.html";

        }else{

            const error = await response.text();

            alert(error);
        }

    }catch(error){

        console.error(error);

        alert("Error al conectar con el servidor");

    }

}