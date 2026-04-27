# Declaración de Uso de Asistentes de Código (IA)

**Estudiante:** Alba Collado Cano 
**Asignatura:** Web Semántica y Social
**Asistente Utilizado:** Gemini (Google)

## 🎯 Propósito del Uso de la IA

Para la realización de esta práctica, se ha utilizado el modelo de lenguaje avanzado Gemini con el objetivo de ir más allá de los requisitos básicos del guion y alcanzar los más altos estándares de desarrollo web moderno. La IA actuó como un mentor técnico (Pair Programming) en las siguientes áreas:

1. **Refactorización y Modernización (JavaScript):**
    * [cite_start]Transición del código base original (que utilizaba `jQuery` y `$.ajax` [cite: 1, 2]) al estándar moderno de JavaScript empleando la **Fetch API** nativa y funciones asíncronas (`async/await`).

2. **Optimización de Consultas SPARQL:**
    * Apoyo en el diseño de consultas semánticas complejas para Wikidata, específicamente en la concatenación de variables dinámicas (Categoría + País) y el manejo de propiedades opcionales (`OPTIONAL { ?place wdt:P18 ?img }`) para evitar la pérdida de resultados cuando faltan datos.

3. **Arquitectura UI/UX y Buenas Prácticas:**
    * Implementación de una interfaz fluida utilizando **CSS Flexbox**.
    * Integración de la librería `Leaflet.markercluster` para mejorar el rendimiento del DOM al renderizar grandes volúmenes de datos geolocalizados.
    * Generación de iconografía dinámica basada en Emojis en lugar de depender de recursos gráficos externos.

4. **Documentación:**
    * Asistencia en la redacción de la memoria del proyecto (`README.md`) y en la generación de comentarios de código profesionales bajo estándares de la industria.