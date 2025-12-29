const express = require('express');
const router = express.Router();
const Calificacion = require('../models/Calificacion');
const Usuario = require('../models/Usuario');

// @route   GET /api/calificaciones
// @desc    Obtener calificaciones (con filtros)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { calificadoId, calificadorId, licitacionId } = req.query;
        let query = {};

        if (calificadoId) query.calificadoId = calificadoId;
        if (calificadorId) query.calificadorId = calificadorId;
        if (licitacionId) query.licitacionId = licitacionId;

        const calificaciones = await Calificacion.find(query).sort({ createdAt: -1 });
        res.json(calificaciones);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/calificaciones/promedio/:usuarioId
// @desc    Obtener promedio de calificaciones de un usuario
// @access  Public
router.get('/promedio/:usuarioId', async (req, res) => {
    try {
        const calificaciones = await Calificacion.find({ calificadoId: req.params.usuarioId });
        
        if (calificaciones.length === 0) {
            return res.json({ promedio: 0, total: 0 });
        }
        
        const suma = calificaciones.reduce((acc, cal) => acc + cal.puntuacion, 0);
        const promedio = suma / calificaciones.length;
        
        res.json({ 
            promedio: Math.round(promedio * 10) / 10,
            total: calificaciones.length,
            calificaciones
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/calificaciones
// @desc    Crear calificación
// @access  Public
router.post('/', async (req, res) => {
    try {
        const calificacion = await Calificacion.create(req.body);
        
        // Actualizar promedio del usuario calificado
        const todasCalificaciones = await Calificacion.find({ calificadoId: req.body.calificadoId });
        const suma = todasCalificaciones.reduce((acc, cal) => acc + cal.puntuacion, 0);
        const promedio = suma / todasCalificaciones.length;
        
        // Intentar actualizar el usuario (si existe en la BD)
        await Usuario.findOneAndUpdate(
            { $or: [{ _id: req.body.calificadoId }, { id: req.body.calificadoId }] },
            { 
                rating: Math.round(promedio * 10) / 10,
                ratingCount: todasCalificaciones.length
            }
        );
        
        res.status(201).json(calificacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear calificación' });
    }
});

// @route   PUT /api/calificaciones/:id
// @desc    Actualizar calificación
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const calificacion = await Calificacion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!calificacion) {
            return res.status(404).json({ mensaje: 'Calificación no encontrada' });
        }
        res.json(calificacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar calificación' });
    }
});

// @route   DELETE /api/calificaciones/:id
// @desc    Eliminar calificación
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const calificacion = await Calificacion.findByIdAndDelete(req.params.id);
        if (!calificacion) {
            return res.status(404).json({ mensaje: 'Calificación no encontrada' });
        }
        res.json({ mensaje: 'Calificación eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar calificación' });
    }
});

module.exports = router;
