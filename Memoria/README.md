# 🌍 Explorador Patrimonial y Geográfico con Wikidata

> Aplicación web interactiva para explorar museos, castillos, volcanes, estadios, observatorios y bases espaciales de todo el mundo, utilizando datos en tiempo real de Wikidata y visualización en mapa.

---

## 📋 Tabla de Contenidos

- [Demo en vivo](#-demo-en-vivo)
- [Descripción del proyecto](#-descripción-del-proyecto)
- [Tecnologías utilizadas](#️-tecnologías-utilizadas)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Instrucciones de ejecución](#-instrucciones-de-ejecución)
    - [Opción 1: Abrir directamente en el navegador](#opción-1-abrir-directamente-en-el-navegador-más-sencillo)
    - [Opción 2: Servidor local con Python](#opción-2-servidor-local-con-python)
    - [Opción 3: Servidor local con Node.js](#opción-3-servidor-local-con-nodejs)
    - [Opción 4: Live Server (VS Code)](#opción-4-live-server-extensión-de-vs-code)
- [Despliegue en producción](#-despliegue-en-producción)
- [Cómo usar la aplicación](#-cómo-usar-la-aplicación)

---

## 🚀 Demo en vivo

> 🔗 **[Ver aplicación desplegada](https://TU-USUARIO.github.io/WSS_Explorador)**  
> *(Sube el proyecto a GitHub Pages siguiendo las instrucciones de [Despliegue](#-despliegue-en-producción))*

---

## 📖 Descripción del proyecto

El **Explorador Patrimonial y Geográfico** es una aplicación web *100% del lado del cliente* (sin backend) que permite al usuario:

1. Seleccionar una **categoría** de punto de interés (museos, castillos, volcanes, etc.)
2. Seleccionar un **país** (cargado dinámicamente desde Wikidata)
3. Visualizar los resultados en un **mapa interactivo** con marcadores agrupados (clustering)
4. Consultar una **ficha informativa** de cada lugar con imagen, descripción y enlace a su web oficial

Toda la información proviene de consultas **SPARQL en tiempo real** contra el endpoint público de [Wikidata Query Service](https://query.wikidata.org/).

---

## 🛠️ Tecnologías utilizadas

| Tecnología                                                                | Versión | Propósito                                       |
|---------------------------------------------------------------------------|---------|-------------------------------------------------|
| HTML5                                                                     | —       | Estructura semántica de la interfaz             |
| CSS3                                                                      | —       | Estilos, variables CSS, diseño responsivo       |
| JavaScript (ES6+)                                                         | —       | Lógica de la aplicación, `async/await`, `fetch` |
| [Leaflet.js](https://leafletjs.com/)                                      | 1.7.1   | Renderizado del mapa interactivo                |
| [Leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster) | 1.4.1   | Agrupación de marcadores en el mapa             |
| [Wikidata SPARQL API](https://query.wikidata.org/)                        | —       | Fuente de datos en tiempo real                  |
| [OpenStreetMap](https://www.openstreetmap.org/)                           | —       | Tiles del mapa base                             |

> ⚠️ **Sin dependencias npm** — todas las librerías se cargan desde CDN. No es necesario instalar nada.

---

## 📁 Estructura del proyecto

```
WSS_Explorador/
└── BuscadorTematico/
    ├── index.html              # Punto de entrada de la aplicación
    ├── css/
    │   └── styles.css          # Todos los estilos (variables, mapa, popups, controles)
    ├── js/
    │   └── app.js              # Lógica principal: SPARQL, Leaflet, eventos
    ├── Memoria
    │   └── README.md           # Este archivo 
    └── Asistente de Código     
        ├── CLAUDE.md           # Archivo .md generado al usar Claude para el proyecto
        └── GEMINI.md           # Archivo .md generado al usar Gemini para el proyecto
```

---

## ▶️ Instrucciones de ejecución

### Requisitos previos

- Un navegador web moderno (Chrome, Firefox, Edge, Safari)
- Conexión a internet (necesaria para cargar las librerías CDN y consultar Wikidata)

---

### Opción 1: Abrir directamente en el navegador *(más sencillo)*

1. Descarga o clona este repositorio:
   ```bash
   git clone https://github.com/TU-USUARIO/WSS_Explorador.git
   ```
2. Navega a la carpeta del proyecto:
   ```bash
   cd WSS_Explorador/BuscadorTematico
   ```
3. Abre el archivo `index.html` directamente en tu navegador:
    - **Windows**: Doble clic en `index.html`, o arrastrarlo al navegador
    - **macOS**: `open index.html`
    - **Linux**: `xdg-open index.html`

> ✅ No se requiere ningún servidor ni instalación adicional.

---

### Opción 2: Servidor local con Python

Si prefieres servir la app desde un servidor local (recomendado para evitar posibles restricciones CORS):

**Python 3:**
```bash
cd WSS_Explorador/BuscadorTematico
python3 -m http.server 8080
```

**Python 2:**
```bash
cd WSS_Explorador/BuscadorTematico
python -m SimpleHTTPServer 8080
```

Abre el navegador en: **[http://localhost:8080](http://localhost:8080)**

---

### Opción 3: Servidor local con Node.js

Si tienes Node.js instalado, puedes usar `http-server`:

```bash
# Instalar http-server globalmente (solo la primera vez)
npm install -g http-server

# Ejecutar desde la carpeta del proyecto
cd WSS_Explorador/BuscadorTematico
http-server -p 8080
```

Abre el navegador en: **[http://localhost:8080](http://localhost:8080)**

---

### Opción 4: Live Server (extensión de VS Code)

1. Instala la extensión [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) en VS Code
2. Abre la carpeta `BuscadorTematico` en VS Code
3. Haz clic derecho sobre `index.html` → **"Open with Live Server"**

---

## ☁️ Despliegue en producción

Al ser una aplicación estática (solo HTML, CSS y JS), puede desplegarse **gratuitamente** en varios servicios:

### GitHub Pages *(recomendado)*

1. Sube el proyecto a un repositorio de GitHub
2. Ve a **Settings → Pages**
3. En *Source*, selecciona la rama `main` y la carpeta `/BuscadorTematico` (o mueve los archivos a la raíz)
4. Guarda y espera unos segundos — tu app estará disponible en:
   ```
   https://TU-USUARIO.github.io/NOMBRE-REPO/
   ```

### Netlify

1. Entra en [netlify.com](https://netlify.com) y crea una cuenta gratuita
2. Arrastra la carpeta `BuscadorTematico` directamente al dashboard de Netlify
3. ¡Listo! Netlify genera una URL pública automáticamente

### Vercel

```bash
# Instalar CLI de Vercel
npm install -g vercel

# Desplegar desde la carpeta del proyecto
cd WSS_Explorador/BuscadorTematico
vercel
```

---

## 📖 Cómo usar la aplicación

1. **Espera** a que el desplegable de países termine de cargarse (tarda unos segundos al consultar Wikidata)
2. **Selecciona** qué quieres buscar en el primer desplegable (ej. *Castillos*)
3. **Selecciona** el país en el segundo desplegable (ej. *España*)
4. **Haz clic** en el botón **"Explorar Mundo"**
5. El mapa mostrará los resultados con marcadores emoji agrupados
6. **Pasa el ratón** por encima de un marcador para ver su ficha con imagen, descripción y enlace web
7. **Haz zoom** para separar los clusters y explorar zonas concretas

