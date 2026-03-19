// ==============================================
// SERVIDOR BACKEND - Registro de Alumnos
// ==============================================
// Este servidor:
// 1. Sirve la página HTML (frontend)
// 2. Almacena los datos de alumnos en memoria
// 3. Identifica a cada usuario con una cookie
// 4. Escucha en 0.0.0.0 para ser accesible desde cualquier IP
// ==============================================

const express = require('express');
const crypto  = require('crypto');   // Para generar IDs únicos
const path    = require('path');

const app  = express();
const PORT = 3000;

// ==============================================
// ALMACENAMIENTO EN MEMORIA
// Objeto donde cada clave es un userId (cookie)
// y el valor es un array de alumnos de ese usuario.
// Ejemplo: { "abc123": [["Juan", 20, 9], ["María", 22, 7]] }
// ==============================================
const datos = {};

// ==============================================
// MIDDLEWARES
// ==============================================

// Permite recibir JSON en el body de los requests POST
app.use(express.json());

// Servir archivos estáticos (index.html, etc.) desde la carpeta actual
app.use(express.static(path.join(__dirname)));

// ------------------------------------------
// Middleware de identificación de usuario
// Lee la cookie "userId" del request.
// Si no existe, genera un ID nuevo y lo envía como cookie.
// Así cada navegador tiene su propia identidad.
// ------------------------------------------
app.use((req, res, next) => {
    // Leer las cookies del header (formato: "clave1=valor1; clave2=valor2")
    const cookies = {};
    if (req.headers.cookie) {
        req.headers.cookie.split(';').forEach(c => {
            const [clave, valor] = c.trim().split('=');
            cookies[clave] = valor;
        });
    }

    if (cookies.userId) {
        // El usuario ya tiene un ID asignado
        req.userId = cookies.userId;
    } else {
        // Primera visita: generar un ID único
        req.userId = crypto.randomUUID();
        // Enviar la cookie al navegador (dura 1 año, accesible desde cualquier ruta)
        res.cookie('userId', req.userId, {
            maxAge: 365 * 24 * 60 * 60 * 1000, // 1 año en milisegundos
            httpOnly: false,
            path: '/'
        });
    }

    // Si el usuario no tiene datos aún, crear un array vacío
    if (!datos[req.userId]) {
        datos[req.userId] = [];
    }

    next(); // Pasar al siguiente middleware/ruta
});

// ==============================================
// RUTAS DE LA API
// ==============================================

// GET /api/alumnos → Devuelve todos los alumnos del usuario
app.get('/api/alumnos', (req, res) => {
    res.json(datos[req.userId]);
});

// POST /api/alumnos → Agrega un alumno nuevo
// Espera un body JSON: { "nombre": "...", "edad": 20, "nota": 9 }
app.post('/api/alumnos', (req, res) => {
    const { nombre, edad, nota } = req.body;

    // Validar que los datos estén completos
    if (!nombre || isNaN(edad) || isNaN(nota)) {
        return res.status(400).json({ error: 'Datos incompletos' });
    }

    // Guardar como array [nombre, edad, nota] en la memoria
    datos[req.userId].push([nombre, Number(edad), Number(nota)]);

    // Devolver el array actualizado
    res.json(datos[req.userId]);
});

// DELETE /api/alumnos → Borra todos los alumnos del usuario
app.delete('/api/alumnos', (req, res) => {
    datos[req.userId] = [];
    res.json([]);
});

// ==============================================
// INICIAR SERVIDOR
// Escucha en 0.0.0.0 para aceptar conexiones
// desde cualquier IP de la red (no solo localhost).
// ==============================================
app.listen(PORT, '0.0.0.0', () => {
    console.log('=========================================');
    console.log(`  Servidor corriendo en el puerto ${PORT}`);
    console.log(`  Local:   http://localhost:${PORT}`);
    console.log('  Red:     http://<TU-IP>:' + PORT);
    console.log('=========================================');
});
