// LLamo a la APi
const api = 'https://rickandmortyapi.com/api/character';

document.getElementById('btnBuscar').addEventListener('click',buscarPersonajes)

function buscarPersonajes(){
    const ingresoUsuario = $("#inputBusqueda").val().trim();  //Usando JQuery
    const elemento = document.getElementById('resultado');  //Sin usar JQuery
    if (ingresoUsuario===''){
        mostrarMensaje(elemento,"Debe ingresar un nombre o un ID");
        return; //Si se ejecuta sale de la funcion
    }
    //Antes de utilziar el fetch debo saber si el usuario ingreso un numero ==> IDE o si ingreso un nombre ==> nomb del pers
    const esNumero = /^\d+$/.test(ingresoUsuario);
    let url = '';
    if (esNumero) url = `${api}/${ingresoUsuario}`;   //Si es un numero le concateno el valor que ingreo el usuario, asi realizo la peticion
    else url = `${api}/?name=${ingresoUsuario}`; //Para el nombre se le debe concatenar ?name=

    fetch(url)
        .then(function (response){
            if (!response.ok) throw new Error ("Personajes no encontrado");
            return response.json();
        })
        /*Utilizo un operador ternario para ver si es un id mando ese dato nada mas,
        si es un nombre, el Json va a tener todos los personajes que se llamen rick en un vector results
        yo quiero el primero entonceso por eso busco la posicion 0 si es false*/
        .then(function (data){
            const personaje = esNumero ? data : data.results[0];      
            mostrarTarjeta(elemento,personaje);  
        })
        .catch(function(){
            mostrarMensaje(elemento,"Personaje No Encontrado");
        });
}

function mostrarTarjeta (contenedor, pj){
    //Hacemos un mapa para poder detectar el estado del pj y luego inyectarle la clase asi el borde cambia, para evitar muchos if
    const statusMap = {
        'Alive': { clase: 'alive', badge: 'badge-alive' },
        'Dead' : { clase: 'dead', badge: 'badge-dead' },
        'unknown': { clase: 'unknown', badge: 'badge-unknown' }
    };
    //Busco el estado del personaje en el mapa, si no es ninguno de esos estados lo agrego por defecto como desconocido
    const estado = statusMap[pj.status] || statusMap['unknown']; 
    
    //Agregamos la tarjeta
    contenedor.innerHTML = `
        <div class="col-auto">
            <div id="borde" class="personaje-card">
                <img 
                    src="${pj.image}"
                    alt="Imagenes de ${pj.name}"
                    class="card-img-personaje"
                >
                <div class="card-body card-body-rm text-center">
                    <h2 class="card-nombre h4 fw-bold">${pj.name}</h2>
                    <div class="mb-3">
                        <span class="badge ${estado.badge}">${pj.status}</span>
                    </div>
                    <div class="info-row text-start border-top pt-2">
                        <p class="info-label mb-0 text-muted"><small>Especie</small></p>
                        <p class="info-value mb-2 fw-bold">${pj.species}</p>
                    </div>
                    <div class="info-row text-start">
                        <p class="info-label mb-0 text-muted"><small>Última ubicación conocida</small></p>
                        <p class="info-value mb-0 fw-bold">${pj.location.name}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    const tarjeta = document.getElementById('borde');
    tarjeta.classList.add(estado.clase);        //Voy a la variable estado y le inyecto la clase definida en el mapa y en el css
}
function mostrarMensaje(contenedor, mensaje) {
    contenedor.innerHTML = `<div class="alert alert-warning text-center mt-3 w-100">${mensaje}</div>`;
}