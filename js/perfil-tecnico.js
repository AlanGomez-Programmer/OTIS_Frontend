const API_URL = "http://localhost:8080";

document.addEventListener(
    "DOMContentLoaded",
    () => {

        console.log(
            "PERFIL TÉCNICO CARGADO"
        );

        cargarPerfil();

    }
);

async function cargarPerfil() {

    try {

        const correo =
            localStorage.getItem(
                "email"
            );

        const rol =
            localStorage.getItem(
                "rol"
            );

        let nombre =
            "Usuario";

        try {

            const usuarioGuardado =
                JSON.parse(
                    localStorage.getItem(
                        "medicitaUsuario"
                    )
                );

            if (
                usuarioGuardado &&
                usuarioGuardado.nombre
            ) {

                nombre =
                    usuarioGuardado.nombre;

            }

        } catch (error) {

            console.log(
                "No se encontró nombre guardado"
            );

        }

        document.getElementById(
            "nombreUsuario"
        ).textContent =
            nombre;

        document.getElementById(
            "rolUsuario"
        ).textContent =
            rol || "Tecnico";

        document.getElementById(
            "perfilNombre"
        ).textContent =
            nombre;

        document.getElementById(
            "perfilCorreo"
        ).textContent =
            correo ||
            "No disponible";

        document.getElementById(
            "perfilRol"
        ).textContent =
            rol ||
            "No disponible";

        await cargarEstadisticas();

    } catch (error) {

        console.error(error);

    }

}

async function cargarEstadisticas() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );

        const response =
            await fetch(
                `${API_URL}/tickets`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

        if (!response.ok) {

            throw new Error(
                "No se pudieron obtener los tickets"
            );

        }

        const tickets =
            await response.json();

        document.getElementById(
            "ticketsAsignados"
        ).textContent =
            tickets.length;

        document.getElementById(
            "ticketsProceso"
        ).textContent =
            tickets.filter(
                ticket =>
                    ticket.estadoTicket?.nombre ===
                    "EN_PROCESO"
            ).length;

        document.getElementById(
            "ticketsResueltos"
        ).textContent =
            tickets.filter(
                ticket =>
                    ticket.estadoTicket?.nombre ===
                    "RESUELTA"
            ).length;

    } catch (error) {

        console.error(error);

    }

}