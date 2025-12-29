const express = require('express');
const router = express.Router();
const Mensaje = require('../models/Mensaje');

// @route   GET /api/mensajes
// @desc    Obtener mensajes (por licitación o usuario)
// @access  Public (simplificado)
router.get('/', async (req, res) => {
    try {
        const { licitacionId, usuarioId } = req.query;
        
        let query = {};
        
        if (licitacionId) {
            // Buscar tanto por string como por número
            query.$or = [
                { licitacionId: licitacionId },
                { licitacionId: parseInt(licitacionId) || licitacionId },
                { licitacionId: String(licitacionId) }
            ];
        }
        
        if (usuarioId) {
            const userQuery = {
                $or: [
                    { emisorId: usuarioId },
                    { emisorId: parseInt(usuarioId) || usuarioId },
                    { receptorId: usuarioId },
                    { receptorId: parseInt(usuarioId) || usuarioId }
                ]
            };
            
            if (query.$or) {
                query = { $and: [{ $or: query.$or }, userQuery] };
            } else {
                query = userQuery;
            }
        }

        const mensajes = await Mensaje.find(query).sort({ createdAt: 1 });
        res.json(mensajes);
    } catch (error) {
        console.error('Error al obtener mensajes:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   PUT /api/mensajes/marcar-leidos
// @desc    Marcar mensajes como leídos
// @access  Public
// IMPORTANTE: Esta ruta debe ir ANTES de /:licitacionId
router.put('/marcar-leidos', async (req, res) => {
    try {
        const { licitacionId, receptorId } = req.body;
        
        // Búsqueda flexible para soportar string y número
        const result = await Mensaje.updateMany(
            { 
                $and: [
                    {
                        $or: [
                            { licitacionId: licitacionId },
                            { licitacionId: parseInt(licitacionId) || licitacionId },
                            { licitacionId: String(licitacionId) }
                        ]
                    },
                    {
                        $or: [
                            { receptorId: receptorId },
                            { receptorId: parseInt(receptorId) || receptorId },
                            { receptorId: String(receptorId) }
                        ]
                    },
                    { leido: false }
                ]
            },
            { $set: { leido: true } }
        );

        console.log(`Mensajes marcados como leídos: ${result.modifiedCount}`);
        res.json({ mensaje: 'Mensajes marcados como leídos', actualizados: result.modifiedCount });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/mensajes/no-leidos/:usuarioId
// @desc    Obtener cantidad de mensajes no leídos
// @access  Public
// IMPORTANTE: Esta ruta debe ir ANTES de /:licitacionId
router.get('/no-leidos/:usuarioId', async (req, res) => {
    try {
        const userId = req.params.usuarioId;
        const count = await Mensaje.countDocuments({
            $or: [
                { receptorId: userId },
                { receptorId: parseInt(userId) || userId }
            ],
            leido: false
        });

        res.json({ count });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/mensajes/usuario/:usuarioId
// @desc    Obtener todos los mensajes de un usuario (enviados y recibidos)
// @access  Public
router.get('/usuario/:usuarioId', async (req, res) => {
    try {
        const userId = req.params.usuarioId;
        
        const mensajes = await Mensaje.find({
            $or: [
                { emisorId: userId },
                { emisorId: parseInt(userId) || userId },
                { receptorId: userId },
                { receptorId: parseInt(userId) || userId }
            ]
        }).sort({ createdAt: -1 });
        
        res.json(mensajes);
    } catch (error) {
        console.error('Error al obtener mensajes del usuario:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/mensajes/:licitacionId
// @desc    Obtener mensajes de una licitación específica
// @access  Public
// IMPORTANTE: Esta ruta debe ir AL FINAL porque captura cualquier parámetro
router.get('/:licitacionId', async (req, res) => {
    try {
        const licId = req.params.licitacionId;
        
        // Buscar tanto por string como por número para mayor compatibilidad
        const mensajes = await Mensaje.find({ 
            $or: [
                { licitacionId: licId },
                { licitacionId: parseInt(licId) || licId },
                { licitacionId: String(licId) }
            ]
        }).sort({ createdAt: 1 });
        
        res.json(mensajes);
    } catch (error) {
        console.error('Error al obtener mensajes:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/mensajes
// @desc    Enviar mensaje
// @access  Public (simplificado)
router.post('/', async (req, res) => {
    try {
        const { 
            licitacionId, 
            emisorId, 
            receptorId, 
            emisorNombre,
            receptorNombre,
            mensaje, 
            adjuntos 
        } = req.body;

        const nuevoMensaje = await Mensaje.create({
            licitacionId,
            emisorId,
            receptorId,
            emisorNombre,
            receptorNombre,
            mensaje,
            adjuntos: adjuntos || [],
            leido: false
        });

        res.status(201).json(nuevoMensaje);
    } catch (error) {
        console.error('Error al enviar mensaje:', error);
        res.status(500).json({ mensaje: 'Error al enviar mensaje' });
    }
});

// @route   DELETE /api/mensajes/conversacion/:licitacionId/:usuarioId
// @desc    Eliminar todos los mensajes de una conversación
// @access  Public
router.delete('/conversacion/:licitacionId/:usuarioId', async (req, res) => {
    try {
        const { licitacionId, usuarioId } = req.params;
        
        // Eliminar mensajes donde el usuario es emisor o receptor en esa licitación
        const result = await Mensaje.deleteMany({
            $or: [
                { licitacionId: licitacionId },
                { licitacionId: parseInt(licitacionId) || licitacionId }
            ],
            $or: [
                { emisorId: usuarioId },
                { emisorId: parseInt(usuarioId) || usuarioId },
                { receptorId: usuarioId },
                { receptorId: parseInt(usuarioId) || usuarioId }
            ]
        });
        
        res.json({ 
            mensaje: 'Conversación eliminada', 
            eliminados: result.deletedCount 
        });
    } catch (error) {
        console.error('Error al eliminar conversación:', error);
        res.status(500).json({ mensaje: 'Error al eliminar conversación' });
    }
});

module.exports = router;
