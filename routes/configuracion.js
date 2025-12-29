const express = require('express');
const router = express.Router();
const Categoria = require('../models/Categoria');
const Rubro = require('../models/Rubro');
const FormaPago = require('../models/FormaPago');
const CondicionEnvio = require('../models/CondicionEnvio');
const DocumentoExigible = require('../models/DocumentoExigible');

// @route   GET /api/configuracion
// @desc    Obtener toda la configuración del sistema
// @access  Public
router.get('/', async (req, res) => {
    try {
        const categorias = await Categoria.find().sort({ createdAt: 1 });
        const rubros = await Rubro.find().sort({ createdAt: 1 });
        const formasPago = await FormaPago.find().sort({ createdAt: 1 });
        const condicionesEnvio = await CondicionEnvio.find().sort({ createdAt: 1 });
        const documentosExigibles = await DocumentoExigible.find().sort({ createdAt: 1 });
        
        res.json({
            categorias,
            rubros,
            formasPago,
            condicionesEnvio,
            documentosExigibles,
            permisos: [],
            settings: {
                categorias: true,
                rubros: true,
                formasPago: true,
                condicionesEnvio: true,
                documentos: true,
                permisos: true
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// ========== CATEGORÍAS ==========
router.post('/categorias', async (req, res) => {
    try {
        const { nombre } = req.body;
        await Categoria.create({ nombre, activo: true });
        const categorias = await Categoria.find().sort({ createdAt: 1 });
        res.json(categorias);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al agregar categoría' });
    }
});

router.put('/categorias/:id', async (req, res) => {
    try {
        const { nombre, activo } = req.body;
        const updateData = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (activo !== undefined) updateData.activo = activo;
        
        await Categoria.findByIdAndUpdate(req.params.id, updateData);
        const categorias = await Categoria.find().sort({ createdAt: 1 });
        res.json(categorias);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar categoría' });
    }
});

router.delete('/categorias/:id', async (req, res) => {
    try {
        await Categoria.findByIdAndDelete(req.params.id);
        const categorias = await Categoria.find().sort({ createdAt: 1 });
        res.json(categorias);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar categoría' });
    }
});

// ========== RUBROS ==========
router.post('/rubros', async (req, res) => {
    try {
        const { nombre } = req.body;
        await Rubro.create({ nombre, activo: true });
        const rubros = await Rubro.find().sort({ createdAt: 1 });
        res.json(rubros);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al agregar rubro' });
    }
});

router.put('/rubros/:id', async (req, res) => {
    try {
        const { nombre, activo } = req.body;
        const updateData = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (activo !== undefined) updateData.activo = activo;
        
        await Rubro.findByIdAndUpdate(req.params.id, updateData);
        const rubros = await Rubro.find().sort({ createdAt: 1 });
        res.json(rubros);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar rubro' });
    }
});

router.delete('/rubros/:id', async (req, res) => {
    try {
        await Rubro.findByIdAndDelete(req.params.id);
        const rubros = await Rubro.find().sort({ createdAt: 1 });
        res.json(rubros);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar rubro' });
    }
});

// ========== FORMAS DE PAGO ==========
router.post('/formas-pago', async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        await FormaPago.create({ nombre, descripcion, activo: true });
        const formasPago = await FormaPago.find().sort({ createdAt: 1 });
        res.json(formasPago);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al agregar forma de pago' });
    }
});

router.put('/formas-pago/:id', async (req, res) => {
    try {
        const { nombre, descripcion, activo } = req.body;
        const updateData = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (descripcion !== undefined) updateData.descripcion = descripcion;
        if (activo !== undefined) updateData.activo = activo;
        
        await FormaPago.findByIdAndUpdate(req.params.id, updateData);
        const formasPago = await FormaPago.find().sort({ createdAt: 1 });
        res.json(formasPago);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar forma de pago' });
    }
});

router.delete('/formas-pago/:id', async (req, res) => {
    try {
        await FormaPago.findByIdAndDelete(req.params.id);
        const formasPago = await FormaPago.find().sort({ createdAt: 1 });
        res.json(formasPago);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar forma de pago' });
    }
});

// ========== CONDICIONES DE ENVÍO ==========
router.post('/condiciones-envio', async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        await CondicionEnvio.create({ nombre, descripcion, activo: true });
        const condicionesEnvio = await CondicionEnvio.find().sort({ createdAt: 1 });
        res.json(condicionesEnvio);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al agregar condición de envío' });
    }
});

router.put('/condiciones-envio/:id', async (req, res) => {
    try {
        const { nombre, descripcion, activo } = req.body;
        const updateData = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (descripcion !== undefined) updateData.descripcion = descripcion;
        if (activo !== undefined) updateData.activo = activo;
        
        await CondicionEnvio.findByIdAndUpdate(req.params.id, updateData);
        const condicionesEnvio = await CondicionEnvio.find().sort({ createdAt: 1 });
        res.json(condicionesEnvio);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar condición de envío' });
    }
});

router.delete('/condiciones-envio/:id', async (req, res) => {
    try {
        await CondicionEnvio.findByIdAndDelete(req.params.id);
        const condicionesEnvio = await CondicionEnvio.find().sort({ createdAt: 1 });
        res.json(condicionesEnvio);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar condición de envío' });
    }
});

// ========== DOCUMENTOS EXIGIBLES ==========
router.post('/documentos', async (req, res) => {
    try {
        const { nombre, descripcion, obligatorio } = req.body;
        await DocumentoExigible.create({ nombre, descripcion, obligatorio: obligatorio || false, activo: true });
        const documentosExigibles = await DocumentoExigible.find().sort({ createdAt: 1 });
        res.json(documentosExigibles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al agregar documento' });
    }
});

router.put('/documentos/:id', async (req, res) => {
    try {
        const { nombre, descripcion, obligatorio, activo } = req.body;
        const updateData = {};
        if (nombre !== undefined) updateData.nombre = nombre;
        if (descripcion !== undefined) updateData.descripcion = descripcion;
        if (obligatorio !== undefined) updateData.obligatorio = obligatorio;
        if (activo !== undefined) updateData.activo = activo;
        
        await DocumentoExigible.findByIdAndUpdate(req.params.id, updateData);
        const documentosExigibles = await DocumentoExigible.find().sort({ createdAt: 1 });
        res.json(documentosExigibles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar documento' });
    }
});

router.delete('/documentos/:id', async (req, res) => {
    try {
        await DocumentoExigible.findByIdAndDelete(req.params.id);
        const documentosExigibles = await DocumentoExigible.find().sort({ createdAt: 1 });
        res.json(documentosExigibles);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar documento' });
    }
});

module.exports = router;
