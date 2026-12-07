const URL_API = "http://localhost:8080/auth/login";
let temporizador;

document.getElementById("login").addEventListener("submit", async (e)=> {
    e.preventDefault();

    const datos = {
         correo: document.getElementById("correo").value,
         contrasena: document.getElementById("password").value
     }

     try {
        const respuesta = await fetch(URL_API, {
            method: "POST",
            headers: {
             "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        })

        const data = await respuesta.json();

        console.log("LOGIN RESPONSE:", data);

        if (!respuesta.ok){
            mostrarAlerta("¡Correo o contraseña inválida!", "error");
            return;
        }

        guardarSesion(data);

        if(data.rol === "Admin"){
            mostrarAlerta("¡Bienvenido!", "aceptado");
            setTimeout(()=>{
                window.location.href = "dashboard-admin.html"
            }, 3000);
        } else if (data.rol === "Tecnico"){
            mostrarAlerta("¡Bienvenido!", "aceptado");
            setTimeout(()=>{
                window.location.href = "dashboard-tecnico.html"
            }, 3000);
        } else if (data.rol === "Usuario") {
            mostrarAlerta("¡Bienvenido!", "aceptado");
            setTimeout(()=>{
                window.location.href = "views/user/dashboard-usuario.html"
            }, 3000);
        } else {
            mostrarError("¡Correo o contraseña inválida!")
        }
 
    } catch (error){
        mostrarAlerta("¡Correo o contraseña inválida!", "error");
    }

})

function mostrarAlerta(mensaje, tipo, duracion = 3000){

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