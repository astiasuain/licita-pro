const express = require('express');
const router = express.Router();
const OrdenCompra = require('../models/OrdenCompra');

// @route   GET /api/ordenes-compra
// @desc    Obtener órdenes de compra (con filtros)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { empresaId, proveedorId, estado, licitacionId } = req.query;
        
        let query = {};
        
        if (empresaId) query.empresaId = empresaId;
        if (proveedorId) query.proveedorId = proveedorId;
        if (estado) query.estado = estado;
        if (licitacionId) query.licitacionId = licitacionId;

        const ordenes = await OrdenCompra.find(query).sort({ createdAt: -1 });
        res.json(ordenes);
    } catch (error) {
        console.error('Error al obtener órdenes:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/ordenes-compra/:id
// @desc    Obtener una orden de compra específica
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const orden = await OrdenCompra.findById(req.params.id);
        
        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden de compra no encontrada' });
        }
        
        res.json(orden);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/ordenes-compra
// @desc    Crear orden de compra
// @access  Public
router.post('/', async (req, res) => {
    try {
        const orden = await OrdenCompra.create(req.body);
        res.status(201).json(orden);
    } catch (error) {
        console.error('Error al crear orden:', error);
        res.status(500).json({ mensaje: 'Error al crear orden de compra' });
    }
});

// @route   PUT /api/ordenes-compra/:id
// @desc    Actualizar orden de compra
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const orden = await OrdenCompra.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        
        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden de compra no encontrada' });
        }
        
        res.json(orden);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error al actualizar orden' });
    }
});

// @route   PUT /api/ordenes-compra/:id/emitir
// @desc    Emitir orden de compra
// @access  Public
router.put('/:id/emitir', async (req, res) => {
    try {
        const { numero, observaciones, archivoOC } = req.body;
        
        const orden = await OrdenCompra.findByIdAndUpdate(
            req.params.id,
            {
                numero,
                observaciones,
                archivoOC,
                estado: 'emitida',
                fechaEmision: new Date()
            },
            { new: true }
        );
        
        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden de compra no encontrada' });
        }
        
        res.json(orden);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error al emitir orden' });
    }
});

// @route   PUT /api/ordenes-compra/:id/aceptar
// @desc    Proveedor acepta la orden
// @access  Public
router.put('/:id/aceptar', async (req, res) => {
    try {
        const orden = await OrdenCompra.findByIdAndUpdate(
            req.params.id,
            {
                estado: 'aceptada',
                fechaAceptacion: new Date()
            },
            { new: true }
        );
        
        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden de compra no encontrada' });
        }
        
        res.json(orden);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error al aceptar orden' });
    }
});

// @route   PUT /api/ordenes-compra/:id/entregar
// @desc    Marcar como entregada
// @access  Public
router.put('/:id/entregar', async (req, res) => {
    try {
        const orden = await OrdenCompra.findByIdAndUpdate(
            req.params.id,
            {
                estado: 'entregada',
                fechaEntregaReal: new Date()
            },
            { new: true }
        );
        
        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden de compra no encontrada' });
        }
        
        res.json(orden);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error al marcar entrega' });
    }
});

// @route   PUT /api/ordenes-compra/:id/facturar
// @desc    Agregar factura
// @access  Public
router.put('/:id/facturar', async (req, res) => {
    try {
        const { factura } = req.body;
        
        const orden = await OrdenCompra.findByIdAndUpdate(
            req.params.id,
            {
                $push: { facturas: factura },
                estado: 'facturada'
            },
            { new: true }
        );
        
        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden de compra no encontrada' });
        }
        
        res.json(orden);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error al facturar' });
    }
});

// @route   DELETE /api/ordenes-compra/:id
// @desc    Eliminar orden (solo borradores)
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const orden = await OrdenCompra.findById(req.params.id);
        
        if (!orden) {
            return res.status(404).json({ mensaje: 'Orden de compra no encontrada' });
        }
        
        if (orden.estado !== 'borrador') {
            return res.status(400).json({ mensaje: 'Solo se pueden eliminar órdenes en borrador' });
        }
        
        await OrdenCompra.findByIdAndDelete(req.params.id);
        res.json({ mensaje: 'Orden eliminada' });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ mensaje: 'Error al eliminar orden' });
    }
});

module.exports = router;
