const express = require('express');
const router = express.Router();
const Invitacion = require('../models/Invitacion');
const Licitacion = require('../models/Licitacion');
const Notificacion = require('../models/Notificacion');

// @route   GET /api/invitaciones
// @desc    Obtener invitaciones (con filtros)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { licitacionId, proveedorId, empresaId, estado } = req.query;
        let query = {};

        if (licitacionId) query.licitacionId = licitacionId;
        if (proveedorId) query.proveedorId = proveedorId;
        if (empresaId) query.empresaId = empresaId;
        if (estado) query.estado = estado;

        const invitaciones = await Invitacion.find(query).sort({ createdAt: -1 });
        res.json(invitaciones);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/invitaciones
// @desc    Crear invitación (invitar proveedor a licitación)
// @access  Public
router.post('/', async (req, res) => {
    try {
        const invitacion = await Invitacion.create(req.body);
        
        // Crear notificación para el proveedor
        await Notificacion.create({
            usuarioId: req.body.proveedorId,
            tipo: 'invitacion',
            titulo: 'Nueva invitación a licitación',
            mensaje: `${req.body.empresaNombre} te invita a participar en "${req.body.licitacionTitulo}"`,
            licitacionId: req.body.licitacionId
        });
        
        // Agregar proveedor a la lista de invitados de la licitación
        await Licitacion.findOneAndUpdate(
            { $or: [{ _id: req.body.licitacionId }, { id: req.body.licitacionId }] },
            { $addToSet: { proveedoresInvitados: req.body.proveedorId } }
        );
        
        res.status(201).json(invitacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear invitación' });
    }
});

// @route   POST /api/invitaciones/multiple
// @desc    Invitar múltiples proveedores
// @access  Public
router.post('/multiple', async (req, res) => {
    try {
        const { licitacionId, licitacionTitulo, empresaId, empresaNombre, proveedores, mensaje } = req.body;
        
        const invitaciones = [];
        
        for (const prov of proveedores) {
            // Verificar si ya existe invitación
            const existe = await Invitacion.findOne({ 
                licitacionId, 
                proveedorId: prov.id 
            });
            
            if (!existe) {
                const inv = await Invitacion.create({
                    licitacionId,
                    licitacionTitulo,
                    empresaId,
                    empresaNombre,
                    proveedorId: prov.id,
                    proveedorNombre: prov.nombre || prov.name,
                    proveedorEmail: prov.email,
                    mensaje,
                    estado: 'pendiente'
                });
                invitaciones.push(inv);
                
                // Notificar
                await Notificacion.create({
                    usuarioId: prov.id,
                    tipo: 'invitacion',
                    titulo: 'Nueva invitación a licitación',
                    mensaje: `${empresaNombre} te invita a participar en "${licitacionTitulo}"`,
                    licitacionId
                });
            }
        }
        
        // Actualizar licitación con proveedores invitados
        const proveedorIds = proveedores.map(p => p.id);
        await Licitacion.findOneAndUpdate(
            { $or: [{ _id: licitacionId }, { id: licitacionId }] },
            { $addToSet: { proveedoresInvitados: { $each: proveedorIds } } }
        );
        
        res.status(201).json({ 
            mensaje: `${invitaciones.length} invitaciones enviadas`,
            invitaciones 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al enviar invitaciones' });
    }
});

// @route   PUT /api/invitaciones/:id/aceptar
// @desc    Aceptar invitación
// @access  Public
router.put('/:id/aceptar', async (req, res) => {
    try {
        const invitacion = await Invitacion.findByIdAndUpdate(
            req.params.id,
            { estado: 'aceptada', fechaRespuesta: new Date() },
            { new: true }
        );
        
        if (!invitacion) {
            return res.status(404).json({ mensaje: 'Invitación no encontrada' });
        }
        
        // Notificar a la empresa
        await Notificacion.create({
            usuarioId: invitacion.empresaId,
            tipo: 'invitacion_aceptada',
            titulo: 'Invitación aceptada',
            mensaje: `${invitacion.proveedorNombre} aceptó participar en "${invitacion.licitacionTitulo}"`,
            licitacionId: invitacion.licitacionId
        });
        
        res.json(invitacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al aceptar invitación' });
    }
});

// @route   PUT /api/invitaciones/:id/rechazar
// @desc    Rechazar invitación
// @access  Public
router.put('/:id/rechazar', async (req, res) => {
    try {
        const invitacion = await Invitacion.findByIdAndUpdate(
            req.params.id,
            { estado: 'rechazada', fechaRespuesta: new Date() },
            { new: true }
        );
        
        if (!invitacion) {
            return res.status(404).json({ mensaje: 'Invitación no encontrada' });
        }
        
        res.json(invitacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al rechazar invitación' });
    }
});

// @route   DELETE /api/invitaciones/:id
// @desc    Eliminar/cancelar invitación
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const invitacion = await Invitacion.findByIdAndDelete(req.params.id);
        if (!invitacion) {
            return res.status(404).json({ mensaje: 'Invitación no encontrada' });
        }
        res.json({ mensaje: 'Invitación eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar invitación' });
    }
});

module.exports = router;
