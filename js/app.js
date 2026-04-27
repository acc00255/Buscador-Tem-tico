/**
 * Explorador Patrimonial y Geográfico (Web Semántica)
 *
 * Archivo: js/app.js
 * * Descripción: Controlador principal de la aplicación. Se encarga de la interacción
 * con el DOM, la inicialización del mapa (Leaflet) y la comunicación asíncrona con
 * el endpoint SPARQL de Wikidata.
 */


// ============================================================================
// 1. CONSTANTES Y VARIABLES GLOBALES
// ============================================================================

const endpointUrl = 'https://query.wikidata.org/sparql'; // Endpoint oficial de Wikidata
let map;                                                        // Instancia global del mapa de Leaflet
let markersLayer;                                               // Capa de agrupación de marcadores (ClusterGroup)


/**
 * Consulta estática para obtener todos los Estados Soberanos (Países).
 * Se solicita wdt:P31 (instancia de) wd:Q3624078 (Estado Soberano).
 * Se utiliza SERVICE wikibase:label para obtener el nombre en español de forma nativa.
 */
const queryPaises = `
SELECT ?country ?countryLabel WHERE {
  ?country wdt:P31 wd:Q3624078. 
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es". }
} 
ORDER BY ?countryLabel
`;

/**
 * Diccionario (Hash Map) estático para la asignación dinámica de iconos.
 * Innovación: Evita depender de imágenes externas y mejora el rendimiento visual.
 * Mapea el ID de la entidad en Wikidata (Ej: wd:Q33506 para Museos) con su emoji.
 */
const iconosPorCategoria = {
    "wd:Q33506": "🏛️", // Museos
    "wd:Q8072": "🌋",  // Volcanes
    "wd:Q23413": "🏰", // Castillos
    "wd:Q483110": "🏟️", // Estadios
    "wd:Q733316": "🔭", // Observatorios Astronómicos
    "wd:Q110221": "🚀"  // Bases Espaciales
};


// ============================================================================
// 2. FUNCIONES DE COMUNICACIÓN (API)
// ============================================================================

/**
 * Función genérica y moderna para realizar consultas SPARQL.
 * Sustituye a $.ajax (jQuery) utilizando la API nativa Fetch.
 *
 * @param {string} query - La consulta SPARQL a ejecutar.
 * @returns {Promise<Object>} - El resultado en formato JSON.
 */
async function makeSPARQLQuery(query) {
    const response = await fetch(endpointUrl + '?query=' + encodeURIComponent(query), {
        headers: {'Accept': 'application/sparql-results+json'}
    });

    // Control de errores HTTP (ej: 400 Bad Request, 500 Server Error)
    if (!response.ok) throw new Error(`Error en la consulta SPARQL: ${response.status}`);
    return await response.json();
}


// ============================================================================
// 3. INICIALIZACIÓN DE LA APLICACIÓN
// ============================================================================

/**
 * Función de arranque. Se ejecuta cuando el DOM está completamente cargado.
 * Separa la lógica de inicialización en pasos secuenciales claros.
 */
async function init() {
    initMap(); // 1. Prepara el lienzo visual (Mapa)
    await cargarPaises(); // 2. Pobla los selectores dinámicos

    // 3. Asigna los Listeners (Eventos del usuario)
    document.getElementById('btn-actualizar').addEventListener('click', cargarPuntosDeInteres);
}

/**
 * Configura la instancia de Leaflet y la capa base de OpenStreetMap.
 */
function initMap() {
    // Coordenadas iniciales [Lat, Lon] a nivel global (zoom 2)
    map = L.map('map').setView([20, 0], 2);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // INNOVACIÓN (Rendimiento): Inicializa un ClusterGroup en lugar de un LayerGroup simple.
    // Esto agrupa los pines masivos, evitando que el navegador se bloquee al renderizar cientos de nodos SVG.
    markersLayer = L.markerClusterGroup({
        chunkedLoading: true, // Carga los marcadores por bloques para no congelar la UI
        spiderfyOnMaxZoom: true // Permite ver marcadores superpuestos exactamente en la misma coordenada
    });
    map.addLayer(markersLayer);

    // Corrección de Bug UX: Obliga a Leaflet a recalcular su tamaño tras la carga inicial
    // del CSS Flexbox, evitando el problema de los "mosaicos grises".
    setTimeout(function() {
        map.invalidateSize();
    }, 250);
}



// ============================================================================
// 4. LÓGICA DE NEGOCIO Y MANEJO DE DATOS
// ============================================================================

/**
 * Ejecuta la consulta SPARQL inicial para poblar el <select> de países.
 */
async function cargarPaises() {
    try {
        const data = await makeSPARQLQuery(queryPaises);
        const select = document.getElementById('pais');

        // Limpiamos el estado de "Cargando..."
        select.innerHTML = '<option value="" disabled selected>Selecciona un país...</option>';

        // Recorremos los bindings (resultados) e insertamos las opciones en el DOM
        data.results.bindings.forEach(row => {
            const idWikidata = row.country.value.split('/').pop(); // Extrae solo la ID (ej. Q29)
            const option = document.createElement('option');
            option.value = 'wd:' + idWikidata;
            option.text = row.countryLabel.value;
            select.appendChild(option);
        });
    } catch (error) {
        console.error("Error cargando países:", error);
        // Feedback al usuario en caso de error de red
        alert("Atención: Hubo un error al intentar cargar los países desde Wikidata.");
    }
}

/**
 * Construye la consulta SPARQL dinámica cruzando la Categoría y el País seleccionados.
 * @param {string} categoriaId - Identificador de la clase en Wikidata (ej: wd:Q33506).
 * @param {string} paisId - Identificador de instancia de país en Wikidata.
 * @returns {string} - Consulta SPARQL formateada.
 */
function getQueryDinamica(categoriaId, paisId) {
    // Uso de Template Literals (``) de ES6 para interpolación de variables segura y legible
    return `
    SELECT DISTINCT ?placeLabel ?lat ?lon ?img ?placeDescription ?website WHERE {
      ?place wdt:P31/wdt:P279* ${categoriaId}. # Búsqueda semántica profunda: Instancia o subclase
      ?place wdt:P17 ${paisId}.                # Condición de ubicación
      ?place p:P625/psv:P625 [                 # Filtrado estricto: Debe tener coordenadas válidas
        wikibase:geoLatitude ?lat;
        wikibase:geoLongitude ?lon
      ].
      OPTIONAL { ?place wdt:P18 ?img. }        # OPTIONAL: No excluye si no tiene foto
      OPTIONAL { ?place wdt:P856 ?website. }   # OPTIONAL: No excluye si no tiene web oficial
      SERVICE wikibase:label { bd:serviceParam wikibase:language "es". }
    } 
    LIMIT 250
    `; // Límite ampliado a 250 aprovechando la eficiencia del MarkerCluster
}

/**
 * Orquestador principal: Lee la entrada del usuario, lanza la consulta SPARQL dinámica,
 * procesa el JSON resultante y dibuja los marcadores en el mapa interactivo.
 */
async function cargarPuntosDeInteres() {
    // Referencias al DOM
    const selectorCategoria = document.getElementById('categoria');
    const selectorPais = document.getElementById('pais');
    const btnActualizar = document.getElementById('btn-actualizar');
    const infoDiv = document.getElementById('resultados-info');

    const categoriaSeleccionada = selectorCategoria.value;
    const paisSeleccionado = selectorPais.value;

    // Validación defensiva del formulario
    if (!paisSeleccionado) {
        alert("Por favor, selecciona un país primero para optimizar la consulta.");
        return;
    }

    const query = getQueryDinamica(categoriaSeleccionada, paisSeleccionado);

    // Mejora de UX: Indicador de carga bloqueando múltiples envíos accidentales
    btnActualizar.innerText = "Consultando Wikidata...";
    btnActualizar.disabled = true;
    infoDiv.style.display = 'none';

    try {
        const data = await makeSPARQLQuery(query);
        markersLayer.clearLayers(); // Reinicia la capa de agrupación para la nueva búsqueda

        const bounds = []; // Array de coordenadas para ajustar la cámara del mapa
        const numResultados = data.results.bindings.length;

        // Recupera el icono temático basado en el mapa diccionario definido arriba
        const emojiElegido = iconosPorCategoria[categoriaSeleccionada] || "📍";

        // Creación del icono Div nativo de Leaflet, sin dependencias de PNGs externos
        const iconoDinamico = L.divIcon({
            className: 'custom-emoji-icon',
            html: `<div>${emojiElegido}</div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32] // Posiciona el bocadillo justo encima del icono
        });

        // Manejo de estado: Sin resultados
        if (numResultados === 0) {
            infoDiv.innerText = "No se encontraron resultados geolocalizados en Wikidata para esta combinación.";
            infoDiv.style.display = 'block';
            infoDiv.style.backgroundColor = '#f8d7da';
            infoDiv.style.color = '#721c24';
        } else {
            // Manejo de estado: Con resultados (Feedback positivo)
            const nombreCat = selectorCategoria.options[selectorCategoria.selectedIndex].text;
            const nombrePais = selectorPais.options[selectorPais.selectedIndex].text;
            infoDiv.innerText = `Éxito: Se han cargado ${numResultados} resultados de ${nombreCat} en ${nombrePais}.`;
            infoDiv.style.display = 'block';
            infoDiv.style.backgroundColor = '#d1ecf1';
            infoDiv.style.color = '#0c5460';

            const marcadoresNuevos = []; // Almacén temporal para inserción por lotes (mejora rendimiento)

            // Procesamiento de datos de la Web Semántica
            data.results.bindings.forEach(info => {
                const lat = parseFloat(info.lat.value);
                const lon = parseFloat(info.lon.value);

                // Sanitización de datos: Proveer valores por defecto si los opcionales no existen
                const imgUrl = info.img ? info.img.value : 'https://via.placeholder.com/300x150?text=Sin+Imagen';
                const desc = info.placeDescription ? info.placeDescription.value : 'Sin descripción en Wikidata.';
                const titulo = info.placeLabel.value;
                const web = info.website ? info.website.value : null;

                // Construcción de la Ficha (Popup) usando un diseño en Tarjeta (Card UI)
                let popupContent = `
                    <div class="card-popup">
                        <div class="card-img" style="background-image: url('${imgUrl}')"></div>
                        <div class="card-body">
                            <h4>${titulo}</h4>
                            <p>${desc}</p>
                            ${web ? `<a href="${web}" target="_blank" class="btn-web">Visitar Web Oficial</a>` : '<span class="no-web">Sin web oficial vinculada</span>'}
                        </div>
                    </div>
                `;

                // Instancia el marcador individual
                const marker = L.marker([lat, lon], { icon: iconoDinamico });

                marker.bindPopup(popupContent, {
                    closeButton: true,
                    className: 'custom-popup'
                });

                // Evento para abrir la ficha al hacer hover (Mejora de UX solicitada)
                marker.on('mouseover', function () { this.openPopup(); });

                marcadoresNuevos.push(marker);
                bounds.push([lat, lon]);
            });

            // Adición masiva al ClusterGroup (Evita repintados continuos del DOM)
            markersLayer.addLayers(marcadoresNuevos);

            // Ajuste automático de la cámara para encuadrar todos los resultados encontrados
            map.flyToBounds(bounds, { padding: [50, 50], duration: 1.5 });
        }

    } catch (error) {
        console.error("Error de conexión/procesamiento:", error);
        alert("Ocurrió un problema al comunicarse con Wikidata. Por favor, revisa la consola.");
    } finally {
        // Restauración del estado de la interfaz tras el bloque asíncrono
        btnActualizar.innerText = "Explorar Mundo";
        btnActualizar.disabled = false;
    }
}

// Inicia el flujo principal asegurando que el DOM exista primero
document.addEventListener('DOMContentLoaded', init);