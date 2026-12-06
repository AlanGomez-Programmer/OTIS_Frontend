const URL_API = "http://localhost:8080/auth/login";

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

        if (!respuesta.ok){
            console.log("Correo o contraseña incorrecta")
        }

        guardarSesion(data);

        if(data.rol === "Admin"){
            window.location.href = "dashboard-admin.html"
        } else if (data.rol === "Tecnico"){
            window.location.href = "dashboard-tecnico.html"
        } else {
            window.location.href = "dashboard-usuario.html"
        }

    } catch (error){
        console.log(error)
    }

})