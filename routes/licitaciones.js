const express = require('express');
const router = express.Router();
const Licitacion = require('../models/Licitacion');
const Propuesta = require('../models/Propuesta');
const Notificacion = require('../models/Notificacion');
const { proteger } = require('../middleware/auth');

// @route   GET /api/licitaciones
// @desc    Obtener todas las licitaciones (con filtros)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { estado, categoria, empresaId, search } = req.query;
        let query = {};

        if (estado) query.estado = estado;
        if (categoria) query.categoria = categoria;
        if (empresaId) query.empresaId = empresaId;
        if (search) {
            query.$or = [
                { titulo: { $regex: search, $options: 'i' } },
                { descripcion: { $regex: search, $options: 'i' } }
            ];
        }

        const licitaciones = await Licitacion.find(query).sort({ createdAt: -1 });
        res.json(licitaciones);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/licitaciones/:id
// @desc    Obtener una licitación por ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const licitacion = await Licitacion.findById(req.params.id);
        if (!licitacion) {
            return res.status(404).json({ mensaje: 'Licitación no encontrada' });
        }
        res.json(licitacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/licitaciones
// @desc    Crear nueva licitación
// @access  Private
router.post('/', proteger, async (req, res) => {
    try {
        // Validar campos requeridos
        if (!req.body.titulo) {
            return res.status(400).json({ mensaje: 'El título es requerido' });
        }
        if (!req.body.fechaLimite) {
            return res.status(400).json({ mensaje: 'La fecha límite es requerida' });
        }
        if (!req.body.empresaId) {
            return res.status(400).json({ mensaje: 'El empresaId es requerido' });
        }

        // Convertir fechaLimite a Date si viene como string
        const licitacionData = {
            ...req.body,
            fechaLimite: new Date(req.body.fechaLimite)
        };

        const licitacion = await Licitacion.create(licitacionData);
        res.status(201).json(licitacion);
    } catch (error) {
        console.error('Error al crear licitación:', error);
        if (error.name === 'ValidationError') {
            const errores = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ mensaje: 'Error de validación', errores });
        }
        res.status(500).json({ mensaje: 'Error al crear licitación', error: error.message });
    }
});

// @route   PUT /api/licitaciones/:id
// @desc    Actualizar licitación
// @access  Private
router.put('/:id', proteger, async (req, res) => {
    try {
        const licitacion = await Licitacion.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!licitacion) {
            return res.status(404).json({ mensaje: 'Licitación no encontrada' });
        }
        res.json(licitacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar licitación' });
    }
});

// @route   PUT /api/licitaciones/:id/cerrar
// @desc    Cerrar licitación
// @access  Private
router.put('/:id/cerrar', proteger, async (req, res) => {
    try {
        const licitacion = await Licitacion.findByIdAndUpdate(
            req.params.id,
            { estado: 'cerrada', fechaCierre: new Date() },
            { new: true }
        );
        if (!licitacion) {
            return res.status(404).json({ mensaje: 'Licitación no encontrada' });
        }
        res.json(licitacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al cerrar licitación' });
    }
});

// @route   PUT /api/licitaciones/:id/cancelar
// @desc    Cancelar licitación
// @access  Private
router.put('/:id/cancelar', proteger, async (req, res) => {
    try {
        const { motivo } = req.body;
        const licitacion = await Licitacion.findByIdAndUpdate(
            req.params.id,
            { estado: 'cancelada', motivoCancelacion: motivo },
            { new: true }
        );
        if (!licitacion) {
            return res.status(404).json({ mensaje: 'Licitación no encontrada' });
        }
        
        // Notificar a proveedores que enviaron propuestas
        const propuestas = await Propuesta.find({ licitacionId: req.params.id });
        for (const prop of propuestas) {
            await Notificacion.create({
                usuarioId: prop.proveedorId,
                tipo: 'licitacion_cancelada',
                titulo: 'Licitación cancelada',
                mensaje: `La licitación "${licitacion.titulo}" ha sido cancelada.`,
                licitacionId: licitacion._id
            });
        }
        
        res.json(licitacion);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al cancelar licitación' });
    }
});

// @route   PUT /api/licitaciones/:id/adjudicar
// @desc    Adjudicar licitación completa a un proveedor
// @access  Private
router.put('/:id/adjudicar', proteger, async (req, res) => {
    try {
        const { proveedorId, proveedorNombre } = req.body;
        
        const licitacion = await Licitacion.findByIdAndUpdate(
            req.params.id,
            { 
                estado: 'adjudicada',
                proveedorAdjudicado: proveedorId,
                proveedorAdjudicadoNombre: proveedorNombre,
                fechaAdjudicacion: new Date()
            },
            { new: true }
        );
        
        if (!licitacion) {
            return res.status(404).json({ mensaje: 'Licitación no encontrada' });
        }

        // Actualizar propuesta ganadora
        await Propuesta.updateMany(
            { licitacionId: req.params.id, proveedorId: proveedorId },
            { estado: 'aceptada' }
        );

        // Rechazar otras propuestas
        await Propuesta.updateMany(
            { licitacionId: req.params.id, proveedorId: { $ne: proveedorId } },
            { estado: 'rechazada' }
        );

        // Notificar al ganador
        await Notificacion.create({
            usuarioId: proveedorId,
            tipo: 'licitacion_adjudicada',
            titulo: '¡Felicitaciones! Ganaste una licitación',
            mensaje: `Tu propuesta para "${licitacion.titulo}" fue seleccionada.`,
            licitacionId: licitacion._id
        });

        res.json(licitacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al adjudicar licitación' });
    }
});

// @route   PUT /api/licitaciones/:id/adjudicar-producto
// @desc    Adjudicar producto específico a un proveedor
// @access  Private
router.put('/:id/adjudicar-producto', proteger, async (req, res) => {
    try {
        const { productoId, proveedorId, proveedorNombre, precio } = req.body;
        
        const licitacion = await Licitacion.findById(req.params.id);
        if (!licitacion) {
            return res.status(404).json({ mensaje: 'Licitación no encontrada' });
        }

        // Inicializar adjudicaciones si no existe
        if (!licitacion.adjudicaciones) {
            licitacion.adjudicaciones = {};
        }

        // Agregar adjudicación del producto
        licitacion.adjudicaciones[productoId] = {
            proveedorId,
            proveedorNombre,
            precio,
            fecha: new Date()
        };

        // Verificar si todos los productos están adjudicados
        const productosIds = licitacion.productos.map(p => p.id.toString());
        const adjudicadosIds = Object.keys(licitacion.adjudicaciones);
        const todosAdjudicados = productosIds.every(id => adjudicadosIds.includes(id));

        if (todosAdjudicados) {
            licitacion.estado = 'adjudicada';
            licitacion.fechaAdjudicacion = new Date();
        }

        await licitacion.save();

        // Notificar al proveedor
        await Notificacion.create({
            usuarioId: proveedorId,
            tipo: 'producto_adjudicado',
            titulo: 'Producto adjudicado',
            mensaje: `Te adjudicaron un producto en "${licitacion.titulo}"`,
            licitacionId: licitacion._id
        });

        res.json(licitacion);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al adjudicar producto' });
    }
});

// @route   DELETE /api/licitaciones/:id
// @desc    Eliminar licitación
// @access  Private
router.delete('/:id', proteger, async (req, res) => {
    try {
        const licitacion = await Licitacion.findByIdAndDelete(req.params.id);
        if (!licitacion) {
            return res.status(404).json({ mensaje: 'Licitación no encontrada' });
        }
        
        // Eliminar propuestas asociadas
        await Propuesta.deleteMany({ licitacionId: req.params.id });
        
        res.json({ mensaje: 'Licitación eliminada' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar licitación' });
    }
});

module.exports = router;
