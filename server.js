const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Cargar variables de entorno
dotenv.config();

// Conectar a MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Rutas API
app.use('/api/auth', require('./routes/auth'));
app.use('/api/usuarios', require('./routes/usuarios'));
app.use('/api/licitaciones', require('./routes/licitaciones'));
app.use('/api/propuestas', require('./routes/propuestas'));
app.use('/api/mensajes', require('./routes/mensajes'));
app.use('/api/notificaciones', require('./routes/notificaciones'));
app.use('/api/ordenes-compra', require('./routes/ordenesCompra'));
app.use('/api/calificaciones', require('./routes/calificaciones'));
app.use('/api/invitaciones', require('./routes/invitaciones'));
app.use('/api/contacto', require('./routes/contacto'));

// Rutas Admin
app.use('/api/admins', require('./routes/admins'));
app.use('/api/configuracion', require('./routes/configuracion'));
app.use('/api/historial-admin', require('./routes/historial-admin'));
app.use('/api/subusuarios', require('./routes/subusuarios'));

// Servir archivos estáticos (HTML, CSS, JS)
app.use(express.static('public'));

// Ruta de info de API
app.get('/api', (req, res) => {
    res.json({ 
        mensaje: '🚀 API LicitaPro funcionando',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            usuarios: '/api/usuarios',
            licitaciones: '/api/licitaciones',
            propuestas: '/api/propuestas',
            mensajes: '/api/mensajes',
            notificaciones: '/api/notificaciones',
            ordenesCompra: '/api/ordenes-compra',
            calificaciones: '/api/calificaciones',
            invitaciones: '/api/invitaciones',
            contacto: '/api/contacto',
            admins: '/api/admins',
            configuracion: '/api/configuracion',
            historialAdmin: '/api/historial-admin',
            subusuarios: '/api/subusuarios'
        }
    });
});

// Redirigir raíz a landing
app.get('/', (req, res) => {
    res.redirect('/landing-licitapro.html');
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

// Manejo de errores global
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ mensaje: 'Error interno del servidor' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`
    ╔══════════════════════════════════════╗
    ║                                      ║
    ║   🚀 Servidor LicitaPro iniciado     ║
    ║   📡 Puerto: ${PORT}                    ║
    ║   🌐 http://localhost:${PORT}           ║
    ║                                      ║
    ╚══════════════════════════════════════╝
    `);
});
