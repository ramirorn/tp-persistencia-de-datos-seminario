# 📚 Registro de Alumnos — Persistencia de Datos

**Seminario — Práctico 3**

**Autor:** Pereyra Roman, Ramiro

---

## 📝 Descripción

Aplicación web de **registro de alumnos** que permite cargar nombre, edad y nota de cada estudiante, visualizarlos en una tabla ordenada por nota y consultar estadísticas (cantidad, suma y promedio de notas).

El proyecto implementa **dos modalidades de persistencia de datos**:

| Modalidad | Archivo | Persistencia |
|---|---|---|
| **Local (LocalStorage)** | `local.html` | Los datos se guardan en el navegador del usuario |
| **Servidor (Express.js)** | `index.html` + `server.js` | Los datos se guardan en memoria en un servidor backend |

---

## 📋 Requisitos previos

- [Node.js](https://nodejs.org/) (v16 o superior)
- npm (se instala junto con Node.js)

---

## 🚀 Instalación

Clonar o descargar el proyecto y luego instalar las dependencias:

```bash
npm install
```

Esto instalará **Express.js**, la única dependencia del proyecto.

---

## 💾 Opción 1 — Persistencia Local (LocalStorage)

Esta versión **no requiere servidor**. Los datos se almacenan directamente en el navegador mediante la API `localStorage`.

### ¿Cómo funciona?

- Al cargar un alumno, se guarda en un array en JavaScript y se persiste en `localStorage` como JSON.
- Al reabrir la página, los datos se recuperan automáticamente desde `localStorage`.
- Los datos **solo existen en ese navegador**. Si se abre desde otro navegador o dispositivo, los datos no se comparten.

### Inicialización

Simplemente abrir el archivo `local.html` directamente en el navegador:

```
# Doble clic sobre el archivo:
local.html

# O desde la terminal:
start local.html
```

> **Nota:** No es necesario iniciar ningún servidor. El archivo funciona de forma completamente independiente.

---

## 🌐 Opción 2 — Persistencia en Servidor (Express.js)

Esta versión utiliza un **servidor backend** con Node.js y Express. Los datos se almacenan en la memoria del servidor y cada usuario es identificado mediante una **cookie** (`userId`).

### ¿Cómo funciona?

- El servidor (`server.js`) expone una API REST con tres endpoints:
  - `GET /api/alumnos` — Obtiene los alumnos del usuario.
  - `POST /api/alumnos` — Agrega un alumno nuevo.
  - `DELETE /api/alumnos` — Borra todos los alumnos del usuario.
- La primera vez que un usuario accede, el servidor le asigna un `userId` único mediante una cookie.
- Los datos se guardan **en memoria** en un objeto JavaScript en el servidor (no en una base de datos).
- Si se reinicia el servidor, **los datos se pierden**.

### Inicialización

1. **Instalar las dependencias** (si no se hizo antes):

   ```bash
   npm install
   ```

2. **Iniciar el servidor:**

   ```bash
   node server.js
   ```

3. **Abrir en el navegador:**

   ```
   http://localhost:3000
   ```

   El servidor escucha en `0.0.0.0:3000`, por lo que también es accesible desde otros dispositivos en la misma red usando la IP de la máquina:

   ```
   http://<TU-IP>:3000
   ```

---

## 📁 Estructura del proyecto

```
persistencia-de-datos-seminario/
├── index.html       → Frontend (versión con servidor)
├── local.html       → Frontend (versión con LocalStorage)
├── server.js        → Servidor backend (Express.js)
├── package.json     → Configuración del proyecto y dependencias
└── README.md        → Este archivo
```

---

## ⚙️ Tecnologías utilizadas

- **HTML5** — Estructura de la interfaz
- **CSS3** — Estilos con variables CSS, glassmorphism y animaciones
- **JavaScript (Vanilla)** — Lógica del cliente
- **Node.js + Express.js** — Servidor backend (solo para la versión con servidor)
- **Google Fonts (Inter)** — Tipografía moderna

---

## 🔑 Diferencias clave entre las dos versiones

| Aspecto | LocalStorage (`local.html`) | Servidor (`index.html` + `server.js`) |
|---|---|---|
| **Requiere servidor** | ❌ No | ✅ Sí (`node server.js`) |
| **Dónde se guardan los datos** | En el navegador | En la memoria del servidor |
| **Datos compartidos entre dispositivos** | ❌ No | ✅ Sí (mismo usuario con cookie) |
| **Persistencia al cerrar navegador** | ✅ Sí (permanecen en `localStorage`) | ❌ No (se pierden al reiniciar el servidor) |
| **Dependencias** | Ninguna | Express.js + Node.js |
