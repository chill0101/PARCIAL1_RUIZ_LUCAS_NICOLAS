# Panel de Vuelos - Jay Jay Airlines

<img src="./img/logo-name.PNG" width="20%">

## Información del Proyecto

**Materia:** Plataformas de Desarrollo  
**Profesor:** Fernando Gonzalo Gaitán  
**Comisión:** ACN4AV  
**Alumno:** Lucas Nicolás Ruiz
**Fecha de entrega:** 21/09/2025

## Archivos del proyecto
- `index.html`: Archivo principal que contiene la estructura del sitio web.
- `departures.js`: Archivo JavaScript que maneja la lógica para obtener y renderizar los vuelos.
- `vuelos.json`: Archivo JSON que contiene la lista de vuelos.
- img/: Carpeta que contiene imágenes utilizadas en el proyecto.
- snapshot/: Carpeta que contiene capturas de pantalla del proyecto.


## CONSIGNA PARCIAL 1 

### Explicación del trabajo

Crear un tablero con la lista de vuelos de un aeropuerto, que renderice la información con el array que se adjunta en esta consigna.
No usar tecnologías que no sean de frontend (HTML, CSS y Javascript) Por ejemplo PHP, Python, .NET, etc.
Además el ejercicio debe resolverse sólo con código Vanilla js, tampoco está permitido el uso de bibliotecas o frameworks como React, Vue, Angular, TypeScript, etc. Excepto casos que ayuden a desarrollar la interfaz gráfica como por ejemplo Bootstrap o Tailwind.

--

### Mostrar vuelos (4 puntos)

[X] Crear una función llamada renderizarVuelos(vuelos) que reciba como argumento un array similar al del archivo adjunto vuelos.json, y genere código HTML como una tabla o cualquier componente similar, que muestre
uno por uno los vuelos con la siguiente información:
- Ciudad / País
- Hora de salida
- Estado
- //Agregué código de vuelo

[X] El diseño debe ser acorde al trabajo planteado y usable.

(Éste es el único punto obligatorio para aprobar el trabajo)

--

### Obtener vuelos de forma asíncrona (3 puntos)

[X] Crear una función llamada obtenerVuelos() que recupere la información de vuelos.json con el método fetch()
- Si los recupera correctamente, debe llamar a la función creada en el ejercicio anterior renderizarVuelos(vuelos) pasándole como
argumento la respuesta.
- Si por algún motivo la respuesta falla, entonces mostrar por pantalla un error indicando que no se pudieron obtener los vuelos. Probar esto último por ejemplo escribiendo la URL de forma incorrecta.

Esta función debe ejecutarse en un intervalo de un minuto para renderizar posibles actualizaciones en los vuelos.

![Mostrar vuelos](./snapshot/mostrar-vuelos.png)

--

### Filtro de búsqueda (3 puntos)

[X] Crear una función llamada manejadorBusquedaCodigo() que gestione las acciones de un formulario de búsqueda, y que permita al usuario buscar el código de un vuelo (de forma local).
- Si el código pertenece a algún vuelo, entonces que vuelva a llamar a la función renderizarVuelos(vuelos) con el único registro encontrado.
- Si el código no le pertenece a algún vuelo, debe mostrar por pantalla un error indicando que no se pudo obtener el vuelo.

![Filtro de búsqueda](./snapshot/filtrar-vuelo.png)

--