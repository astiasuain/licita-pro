const express = require('express');
const router = express.Router();
const Notificacion = require('../models/Notificacion');

// @route   GET /api/notificaciones
// @desc    Obtener notificaciones del usuario
// @access  Public (simplificado)
router.get('/', async (req, res) => {
    try {
        const { usuarioId, limite = 50, soloNoLeidas } = req.query;
        
        let query = {};
        
        if (usuarioId) {
            query.usuarioId = usuarioId;
        }
        
        if (soloNoLeidas === 'true') {
            query.leida = false;
        }

        const notificaciones = await Notificacion.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limite));

        res.json(notificaciones);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/notificaciones/count/:usuarioId
// @desc    Obtener cantidad de notificaciones no leídas
// @access  Public
router.get('/count/:usuarioId', async (req, res) => {
    try {
        const count = await Notificacion.countDocuments({
            usuarioId: req.params.usuarioId,
            leida: false
        });

        res.json({ count });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/notificaciones
// @desc    Crear notificación
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { usuarioId, tipo, titulo, mensaje, licitacionId } = req.body;

        const notificacion = await Notificacion.create({
            usuarioId,
            tipo: tipo || 'general',
            titulo,
            mensaje,
            licitacionId,
            leida: false
        });

        res.status(201).json(notificacion);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error al crear notificación' });
    }
});

// @route   PUT /api/notificaciones/:id/leer
// @desc    Marcar notificación como leída
// @access  Public
router.put('/:id/leer', async (req, res) => {
    try {
        const notificacion = await Notificacion.findByIdAndUpdate(
            req.params.id,
            { leida: true },
            { new: true }
        );

        if (!notificacion) {
            return res.status(404).json({ mensaje: 'Notificación no encontrada' });
        }

        res.json(notificacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   PUT /api/notificaciones/leer-todas/:usuarioId
// @desc    Marcar todas las notificaciones como leídas
// @access  Public
router.put('/leer-todas/:usuarioId', async (req, res) => {
    try {
        await Notificacion.updateMany(
            { usuarioId: req.params.usuarioId, leida: false },
            { leida: true }
        );

        res.json({ mensaje: 'Todas las notificaciones marcadas como leídas' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   DELETE /api/notificaciones/:id
// @desc    Eliminar notificación
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const notificacion = await Notificacion.findByIdAndDelete(req.params.id);

        if (!notificacion) {
            return res.status(404).json({ mensaje: 'Notificación no encontrada' });
        }

        res.json({ mensaje: 'Notificación eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

module.exports = router;
