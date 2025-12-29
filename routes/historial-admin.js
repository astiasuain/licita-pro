const express = require('express');
const router = express.Router();
const HistorialAdmin = require('../models/HistorialAdmin');

// @route   GET /api/historial-admin
// @desc    Obtener historial de actividades
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { limit } = req.query;
        const historial = await HistorialAdmin.find()
            .sort({ fecha: -1 })
            .limit(parseInt(limit) || 100);
            
        res.json(historial);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/historial-admin
// @desc    Registrar actividad
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { adminId, admin, accion, detalle } = req.body;
        
        const registro = await HistorialAdmin.create({
            adminId,
            admin,
            accion,
            detalle,
            fecha: new Date()
        });
        
        res.status(201).json(registro);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al registrar actividad' });
    }
});

// @route   DELETE /api/historial-admin
// @desc    Limpiar historial
// @access  Public
router.delete('/', async (req, res) => {
    try {
        await HistorialAdmin.deleteMany({});
        res.json({ mensaje: 'Historial limpiado' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al limpiar historial' });
    }
});

module.exports = router;
