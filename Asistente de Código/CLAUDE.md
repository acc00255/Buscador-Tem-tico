# 🤖 CLAUDE.md — Uso de Asistente de IA en este Proyecto

Este fichero documenta cómo se utilizó **Claude** (de Anthropic) como asistente de código durante el desarrollo de esta práctica, de acuerdo con las recomendaciones de transparencia en el uso de herramientas de IA.

---

## Herramienta utilizada

| Campo         | Detalle                        |
|---------------|--------------------------------|
| **Asistente** | Claude (Anthropic)             |
| **Modelo**    | Claude Sonnet 4                |
| **Interfaz**  | [claude.ai](https://claude.ai) |

---

## ¿Para qué se usó el asistente?

El asistente se empleó como apoyo en las siguientes áreas:

### 1. Generación del README.md
Se solicitó al asistente que, una vez analizado el proyecto completo (estructura de archivos, código HTML/CSS/JS), redactara un `README.md` profesional y detallado que incluyera:
- Instrucciones de ejecución para múltiples entornos
- Guía de despliegue en servicios gratuitos (GitHub Pages, Netlify, Vercel)
- Descripción de tecnologías, características y buenas prácticas

### 2. Revisión y sugerencias de código

El asistente fue consultado para revisar decisiones de implementación en `app.js`, como:
- El uso de `addLayers()` en bulk en lugar de añadir marcadores uno a uno al cluster (mejora de rendimiento)
- La estructura de la query SPARQL dinámica con `OPTIONAL` para imagen y web
- El patrón `flyToBounds` con `padding` para la animación de vuelo al resultado

### 3. Buenas prácticas CSS

Se consultó sobre la organización de variables CSS con `:root`, la separación de estilos por componente (header, controls, map, popup, info-bar) y el uso de `filter: drop-shadow` para los iconos emoji en el mapa.

---

## Flujo de trabajo con IA

```
Desarrollo propio  →  Consulta a Claude  →  Revisión crítica  →  Integración
(lógica SPARQL,       (revisión, mejoras,    (validación manual   (código final
 mapa, UI base)        README, doc)            del código)          en el repo)
```

> ⚠️ **Todo el código del proyecto fue escrito, revisado y validado manualmente por el autor.** El asistente se usó como herramienta de apoyo, no como generador automático del proyecto completo.

---

## Prompts principales utilizados

A continuación se recogen (resumidos) los prompts más relevantes enviados al asistente:

1. *"Dado el siguiente proyecto [adjunto zip], elabora un README.md detallado que incluya instrucciones de ejecución, despliegue en servicio gratuito, buenas prácticas y tabla de tecnologías."*

2. *"¿Cuál es la diferencia de rendimiento entre añadir marcadores uno a uno con `addLayer()` vs en bulk con `addLayers()` en Leaflet.markercluster?"*

3. *"Revisa esta query SPARQL: ¿es correcto usar `wdt:P31/wdt:P279*` para capturar subclases?"*

---

## Reflexión sobre el uso de IA

El uso de asistentes como Claude en el desarrollo de software puede ser muy productivo siempre que se aplique con criterio:

- ✅ Acelera la redacción de documentación técnica
- ✅ Permite contrastar decisiones de diseño rápidamente
- ✅ Ayuda a detectar posibles errores o malos patrones
- ⚠️ Requiere validación humana — el código generado por IA puede contener errores sutiles
- ⚠️ No sustituye el aprendizaje ni la comprensión profunda del dominio
