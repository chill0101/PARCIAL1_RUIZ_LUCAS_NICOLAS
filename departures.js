// array para guardar todos los vuelos
let todosLosVuelos = [];



// obtener vuelos asincronicamente
async function obtenerVuelos() {
    // console.log('obtenerVuelos'); // debug para ver que se está llamando a la función cada 60 segundos :v
    try {
        const response = await fetch('vuelos.json'); // como es una función asíncrona, se usa await
        if (!response.ok) { // si la respuesta no es ok, lanza un error -- usando lógica de error first
            throw new Error(`Error HTTP: ${response.status}`); // throweamos HTTP porque es del fetch
        }
        const vuelos = await response.json(); // parseo la respuesta a json para manejarla mejor
        todosLosVuelos = vuelos; // agarramos el json y lo guardamos en la variable global
        renderizarVuelos(vuelos); // como todo está bien, llamamos a la función para renderizar los vuelos usando el json obtenido
        
    } catch (error) { // catch
        console.error('Error al obtener vuelos:', error);
        mostrarError('Error: No se pudieron obtener los vuelos');
    }
}

// filtrar vuelos por código
function manejadorBusquedaCodigo() {
    const inputFiltro = document.getElementById('inputFiltroBusqueda'); // tomamos estos elementos del HTML por id porque es único
    const inputCodigo = document.getElementById('codigoVuelo'); 
    const botonMostrarTodos = document.getElementById('mostrarTodosLosVuelos');
    
    // listener para el submit
    inputFiltro.addEventListener('submit', function(e) {
        //console.log(e); // debug
        e.preventDefault(); // usamos el preventDefault para que no recargue la página
        
        const codigoBuscado = inputCodigo.value.trim().toUpperCase(); // limpiar el input y pasamos a mayísculas para buscar mejor
        
        if (!codigoBuscado) { // de todas formas está el required en el HTML, pero esto añade una capa extra
            mostrarError('Ingrese un código de vuelo válido.'); // usamos mostrarError para mostrar el error
            return; // return para salir de la función si no hay código
        }
        
        // Buscar el vuelo por código -- usamos find porque son únicos
        const vueloEncontrado = todosLosVuelos.find(vuelo => 
            vuelo.codigo.toUpperCase() === codigoBuscado
        );
        
        if (!vueloEncontrado) {
            mostrarError(`No se pudo obtener el vuelo con código "${codigoBuscado}". Rechequeá el código para asegurarte de que sea un código existente.`);
        } else {
            renderizarVuelos([vueloEncontrado]); // Mostrar solo el vuelo encontrado
        }
    });
    
    // botón para mostrar todos los vuelos
    botonMostrarTodos.addEventListener('click', function() {
        inputCodigo.value = ''; // limpieza del campo
        renderizarVuelos(todosLosVuelos); // llamamos a la función para renderizar todos los vuelos
    });
}

// función para mostrar errores en pantalla
function mostrarError(mensaje) {
    const departuresContainer = document.getElementById('departures'); // tomamos el container de la tabla para mostrar el error
    departuresContainer.innerHTML = `
        <div class="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <div class="text-red-600 text-xl font-semibold mb-2">ERROR</div>
            <p class="text-red-700">${mensaje}</p>
            <img src="./img/404-img.png" alt="Error Image" class="mx-auto mt-4 w-36 h-36 object-contain">
        </div>
    `;
}

function renderizarVuelos(vuelos) { // función para renderizar los vuelos en la tabla -- esta es la función más importante ^^ 
    const departuresContainer = document.getElementById('departures'); // tomamos el container de la tabla
    // console.log(departuresContainer); // debug para ver si lo estoy tomando bien al container
    let html = `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden">
            <div class="bg-[#062e47] px-6 py-4">
                <h2 class="text-xl font-semibold text-white">Información de Vuelos</h2>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-cyan-800 text-white">
                        <tr>
                            <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Código</th>
                            <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Destino</th>
                            <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Hora de Salida</th>
                            <th class="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Estado</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
    `;

    vuelos.forEach((flight, i) => { // recorremos el array de vuelos y crear filas para cada uno
        // determinar estilo de estado con switch
        let badgeColor = '';
        
        switch(flight.estado) { // switchcito para determinar el color del badge según el estado
            case 'En horario':
                badgeColor = 'bg-green-50 text-green-700 border-green-200';
                break;
            case 'Retrasado':
                badgeColor = 'bg-orange-50 text-orange-700 border-orange-200';
                break;
            case 'Cancelado':
                badgeColor = 'bg-red-50 text-red-700 border-red-200';
                break;
            case 'Embarcando':
                badgeColor = 'bg-blue-50 text-blue-700 border-blue-200';
                break;
            default:
                badgeColor = 'bg-gray-50 text-gray-700 border-gray-200';
        }
        // agregar fila a la tabla
        html += `
        <tr class="bg-white hover:bg-gray-50 transition-colors duration-200">
            <td class="px-6 py-4">
                <span class="font-mono font-semibold text-gray-900">${flight.codigo}</span>
            </td>
            <td class="px-6 py-4">
                <div class="flex items-center space-x-3">
                    <img src="${flight.bandera_url}" alt="Bandera" class="w-8 h-5 object-cover rounded shadow-sm">
                    <div>
                        <div class="font-semibold text-gray-900">${flight.destino_ciudad}</div>
                        <div class="text-sm text-gray-500">${flight.destino_pais}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4">
                <span class="font-mono text-lg font-semibold text-gray-900">${flight.hora_salida}</span>
            </td>
            <td class="px-6 py-4">
                <span class="inline-flex items-center justify-center px-3 py-1 rounded-lg text-sm font-medium border w-24 ${badgeColor}">
                    ${flight.estado}
                </span>
            </td>
        </tr>
        `;
    });

    html += `
                    </tbody>
                </table>
            </div>
        </div>
    `;

    departuresContainer.innerHTML = html;  // insertamos el HTML generado en el container
}


// Ejecutar obtenerVuelos() cada minuto (60000 ms) para actualizar la tabla automáticamente -- aunque sabemos que en este contexto no cambia lo vimos en clase
setInterval(obtenerVuelos, 60000);


    obtenerVuelos();
    manejadorBusquedaCodigo(); // Inicializar el manejador de búsqueda

