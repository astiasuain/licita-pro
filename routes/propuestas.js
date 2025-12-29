const express = require('express');
const router = express.Router();
const Propuesta = require('../models/Propuesta');
const Licitacion = require('../models/Licitacion');
const Notificacion = require('../models/Notificacion');
const { proteger } = require('../middleware/auth');

// @route   GET /api/propuestas
// @desc    Obtener propuestas (con filtros)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { licitacionId, proveedorId, estado } = req.query;
        let query = {};

        if (licitacionId) query.licitacionId = licitacionId;
        if (proveedorId) query.proveedorId = proveedorId;
        if (estado) query.estado = estado;

        const propuestas = await Propuesta.find(query).sort({ createdAt: -1 });
        res.json(propuestas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/propuestas/:id
// @desc    Obtener una propuesta por ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const propuesta = await Propuesta.findById(req.params.id);
        if (!propuesta) {
            return res.status(404).json({ mensaje: 'Propuesta no encontrada' });
        }
        res.json(propuesta);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/propuestas
// @desc    Crear nueva propuesta
// @access  Private
router.post('/', proteger, async (req, res) => {
    try {
        const propuesta = await Propuesta.create(req.body);
        
        // Obtener la licitación para notificar a la empresa
        const licitacion = await Licitacion.findOne({
            $or: [
                { _id: req.body.licitacionId },
                { id: req.body.licitacionId }
            ]
        });
        
        if (licitacion) {
            await Notificacion.create({
                usuarioId: licitacion.empresaId,
                tipo: 'nueva_propuesta',
                titulo: 'Nueva Propuesta Recibida',
                mensaje: `${req.body.nombreProveedor || 'Un proveedor'} envió una propuesta para "${licitacion.titulo}"`,
                licitacionId: licitacion._id
            });
        }
        
        res.status(201).json(propuesta);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear propuesta', error: error.message });
    }
});

// @route   PUT /api/propuestas/:id
// @desc    Actualizar propuesta
// @access  Private
router.put('/:id', proteger, async (req, res) => {
    try {
        const propuesta = await Propuesta.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!propuesta) {
            return res.status(404).json({ mensaje: 'Propuesta no encontrada' });
        }
        res.json(propuesta);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar propuesta' });
    }
});

// @route   PUT /api/propuestas/:id/aceptar
// @desc    Aceptar propuesta
// @access  Private
router.put('/:id/aceptar', proteger, async (req, res) => {
    try {
        const propuesta = await Propuesta.findByIdAndUpdate(
            req.params.id,
            { 
                estado: 'aceptada',
                fechaAceptacion: new Date()
            },
            { new: true }
        );
        
        if (!propuesta) {
            return res.status(404).json({ mensaje: 'Propuesta no encontrada' });
        }

        // Obtener licitación
        const licitacion = await Licitacion.findOne({
            $or: [
                { _id: propuesta.licitacionId },
                { id: propuesta.licitacionId }
            ]
        });

        // Notificar al proveedor
        await Notificacion.create({
            usuarioId: propuesta.proveedorId,
            tipo: 'propuesta_aceptada',
            titulo: '¡Propuesta Aceptada!',
            mensaje: `Tu propuesta para "${licitacion?.titulo || 'la licitación'}" ha sido aceptada.`,
            licitacionId: propuesta.licitacionId
        });

        res.json(propuesta);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al aceptar propuesta' });
    }
});

// @route   PUT /api/propuestas/:id/rechazar
// @desc    Rechazar propuesta
// @access  Private
router.put('/:id/rechazar', proteger, async (req, res) => {
    try {
        const { motivo } = req.body;
        
        const propuesta = await Propuesta.findByIdAndUpdate(
            req.params.id,
            { 
                estado: 'rechazada',
                motivoRechazo: motivo,
                fechaRechazo: new Date()
            },
            { new: true }
        );
        
        if (!propuesta) {
            return res.status(404).json({ mensaje: 'Propuesta no encontrada' });
        }

        // Obtener licitación
        const licitacion = await Licitacion.findOne({
            $or: [
                { _id: propuesta.licitacionId },
                { id: propuesta.licitacionId }
            ]
        });

        // Notificar al proveedor
        await Notificacion.create({
            usuarioId: propuesta.proveedorId,
            tipo: 'propuesta_rechazada',
            titulo: 'Propuesta no seleccionada',
            mensaje: `Tu propuesta para "${licitacion?.titulo || 'la licitación'}" no fue seleccionada.${motivo ? ` Motivo: ${motivo}` : ''}`,
            licitacionId: propuesta.licitacionId
        });

        res.json(propuesta);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al rechazar propuesta' });
    }
});

// @route   PUT /api/propuestas/:id/revisar
// @desc    Marcar propuesta como revisada
// @access  Private
router.put('/:id/revisar', proteger, async (req, res) => {
    try {
        const propuesta = await Propuesta.findByIdAndUpdate(
            req.params.id,
            { estado: 'revisada' },
            { new: true }
        );
        if (!propuesta) {
            return res.status(404).json({ mensaje: 'Propuesta no encontrada' });
        }
        res.json(propuesta);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al marcar como revisada' });
    }
});

// @route   DELETE /api/propuestas/:id
// @desc    Eliminar propuesta
// @access  Private
router.delete('/:id', proteger, async (req, res) => {
    try {
        const propuesta = await Propuesta.findByIdAndDelete(req.params.id);
        if (!propuesta) {
            return res.status(404).json({ mensaje: 'Propuesta no encontrada' });
        }
        res.json({ mensaje: 'Propuesta eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar propuesta' });
    }
});

module.exports = router;
