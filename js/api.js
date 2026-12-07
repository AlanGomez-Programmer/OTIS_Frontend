// URL del API configurada en config.js para GitHub Pages + backend local en red
const URL_API = window.URL_API || "http://localhost:8080";

async function buscarDatos(correo, token){
    try{
        const respuesta = await fetch(`${URL_API}/usuarios/correo/${correo}`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        })

        return await respuesta.json();
    } catch (error) {
        console.log(error);
    }
}

async function listaCategorias(token) {
    try{
        const response = await fetch(`${URL_API}/categorias`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        } 
        )
        const categorias = await response.json();
        return  categorias;
    }catch (error){
        console.log(error)
    }
}

async function listaPrioridades(token){
    try{
        const response = await fetch(`${URL_API}/prioridades`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        })

        if (!response.ok) {
            console.log("No se puedo acceder a las prioridades")
        }
        return response.json();
    } catch(error){
        console.log(error)
    }
}

async function crearTicket(idUsuario, ticket, token) {
    try{
        const response = await fetch(`${URL_API}/tickets/usuarios/${idUsuario}`, {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(ticket)
        });
        
        const respuesta = await response.json();

        if(!response.ok){
            mostrarAlertaTicket(respuesta.message, "error");
            return null;
        }

        return respuesta;
    } catch(error){
        mostrarAlertaTicket("Error al crear ticket", "error")
    }
}

async function listaTicketsUsuario(token, idUsuario){
    try{
        const response = await fetch(`${URL_API}/tickets/${idUsuario}`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });
        
        const tickets = await response.json();

        if (!response.ok){
            mostrarAlertaListaTicket(tickets.message, "error")
            return null;
        }
        return tickets;
    } catch(error){
        console.log(error)
    }

}

async function listaTickets(token) {
    try{
        const response = await fetch(`${URL_API}/tickets`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsCerrados(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/cerrados`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsEnProceso(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/en_proceso`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsAbiertos(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/abiertos`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsAsignados(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/asignados`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsResueltos(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/resueltos`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsHardware(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/categoria/hardware`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsSoftware(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/categoria/software`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsRedes(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/categoria/redes`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsAccesos(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/categoria/accesos`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTicketsOtros(token) {
    try{
        const response = await fetch(`${URL_API}/tickets/categoria/otros`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaUsuarios(token) {
    try{
        const response = await fetch(`${URL_API}/usuarios`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function listaTecnicos(token) {
    try{
        const response = await fetch(`${URL_API}/usuarios/tecnicos`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const tickets = await response.json();

            if (!response.ok){
                mostrarAlertaListaTicket(response.message, "error")
                return null;
            }
            return tickets;
    } catch(error){

    }
}

async function asignarTecnicoTicket(idTicket, idTecnico, token) {
    try{
        const response = await fetch(`${URL_API}/tickets/${idTicket}/asignar_tecnico/${idTecnico}?idTecnico=${idTecnico}`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const ticket = await response.json();

            if (!response.ok){
                console.log(ticket.message);
                return null;
            }
            return ticket;
    } catch(error){
        console.log(error);
    }
}

async function cambiarEstadoTicket(idTicket, idUsuario, idEstado, token) {
    try{
        const response = await fetch(`${URL_API}/tickets/${idTicket}/${idUsuario}/estado/${idEstado}`,
            {
                method: "PATCH",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const ticket = await response.json();

            if (!response.ok){
                console.log(ticket.message);
                return null;
            }
            return ticket;
    } catch(error){
        console.log(error);
    }
}

async function listaComentariosTicket(token, idTicket) {
    try{
        const response = await fetch(`${URL_API}/comentarios/ticket/${idTicket}`,
            {
                method: "GET",
                headers: {
                    "Authorization": "Bearer " + token
                }
            })

            const comentarios = await response.json();

            if (!response.ok){
                console.log(comentarios.message);
                return null;
            }
            return comentarios;
    } catch(error){
        console.log(error);
    }
}

async function crearComentario(comentario, token) {
    try{
        const response = await fetch(`${URL_API}/comentarios`,
            {
                method: "POST",
                headers: {
                    "Authorization": "Bearer " + token,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(comentario)
            })

            const respuesta = await response.json();

            if (!response.ok){
                return { error: respuesta.message };
            }
            return respuesta;
    } catch(error){
        console.log(error);
    }
}

// ================= Funciones del área de usuario =================

async function listaUsuarioTicket(token, ticketId){
    try{
        const response = await fetch(`${URL_API}/tickets/${ticketId}/lista`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });
        const usuario = await response.json();
        if (!response.ok){
            mostrarAlertaListaTicket(usuario.message, "error")
            return null;
        }
        return usuario;
    } catch(error){
        console.log(error)
    }
}

async function listaEstados(token){
    try{
        const response = await fetch(`${URL_API}/estados`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        if (!response.ok) {
            console.log("No se pudo acceder a los estados");
            return [];
        }
        return await response.json();
    } catch(error){
        console.log(error);
        return [];
    }
}

async function listaComentariosTicket(token, idTicket){
    try{
        const response = await fetch(`${URL_API}/comentarios/ticket/${idTicket}`, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const comentarios = await response.json();

        if (!response.ok){
            console.log(comentarios.message);
            return null;
        }
        return comentarios;
    } catch(error){
        console.log(error);
        return null;
    }
}

async function crearComentario(comentario, token){
    try{
        const response = await fetch(`${URL_API}/comentarios`, {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + token,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(comentario)
        });

        const respuesta = await response.json();

        if (!response.ok){
            return { error: respuesta.message ?? "No se pudo enviar el comentario" };
        }
        return respuesta;
    } catch(error){
        console.log(error);
        return { error: "Error al conectar con el servidor" };
    }
}

async function cambiarEstadoTicket(token, ticketId, usuarioId, estadoId){
    try{
        const response = await fetch(`${URL_API}/tickets/${ticketId}/${usuarioId}/estado/${estadoId}`, {
            method: "PATCH",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const respuesta = await response.json();

        if (!response.ok){
            return { error: respuesta.message ?? "No se pudo cambiar el estado" };
        }
        return respuesta;
    } catch(error){
        console.log(error);
        return { error: "Error al conectar con el servidor" };
    }
}