const API_URL = "http://localhost:8080";

document.addEventListener("DOMContentLoaded", () => {

    cargarTickets();

});

async function cargarTickets(){

    try{

        const response = await fetch(
            `${API_URL}/tickets`
        );

        if(!response.ok){
            throw new Error("No se pudieron obtener los tickets");
        }

        const tickets = await response.json();

        actualizarResumen(tickets);

        mostrarTickets(tickets);

    }catch(error){

        console.error(error);

    }

}

function actualizarResumen(tickets){

    document.getElementById("contadorTickets")
        .textContent =
        `${tickets.length} tickets · Ordenados por vencimiento`;

    document.getElementById("alertaTickets")
        .textContent =
        `⚠️ ${tickets.length} tickets activos`;

    if(tickets.length > 0){

        document.getElementById("proximoTicket")
            .textContent =
            `Próximo: OT-${tickets[0].id}`;

    }

}

function mostrarTickets(tickets){

    const tabla =
        document.getElementById("tablaTickets");

    tabla.innerHTML = "";

    tickets.forEach(ticket => {

        let prioridad =
            ticket.prioridad?.nombre ||
            ticket.prioridad?.descripcion ||
            "Sin prioridad";

        let estado =
            ticket.estadoTicket?.nombre ||
            ticket.estadoTicket?.descripcion ||
            "Sin estado";

        const fila = document.createElement("tr");

        fila.innerHTML = `

            <td>

                <strong>
                    ${ticket.titulo}
                </strong>

                <br>

                OT-${ticket.id}

            </td>

            <td>
                ${prioridad}
            </td>

            <td>
                ${estado}
            </td>

            <td>
                ${formatearFecha(
                    ticket.fechaCreacion
                )}
            </td>

            <td>

                <a href="detalle-ticket-tecnico.html?id=${ticket.id}">
                    Abrir →
                </a>

            </td>

        `;

        tabla.appendChild(fila);

    });

}

function formatearFecha(fecha){

    return new Date(fecha)
        .toLocaleDateString("es-GT");

}