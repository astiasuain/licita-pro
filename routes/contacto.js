const express = require('express');
const router = express.Router();
const Contacto = require('../models/Contacto');

// @route   POST /api/contacto
// @desc    Enviar mensaje de contacto (público)
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { nombre, apellido, email, telefono, empresa, tipo, mensaje } = req.body;

        const contacto = await Contacto.create({
            nombre,
            apellido,
            email,
            telefono,
            empresa,
            tipo,
            mensaje
        });

        res.status(201).json({ 
            mensaje: 'Mensaje enviado correctamente',
            contacto 
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al enviar mensaje' });
    }
});

// @route   GET /api/contacto
// @desc    Obtener todos los contactos (admin)
// @access  Private (implementar auth de admin)
router.get('/', async (req, res) => {
    try {
        const contactos = await Contacto.find()
            .sort({ createdAt: -1 });

        res.json(contactos);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   PUT /api/contacto/:id
// @desc    Actualizar estado de contacto
// @access  Private (admin)
router.put('/:id', async (req, res) => {
    try {
        const contacto = await Contacto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!contacto) {
            return res.status(404).json({ mensaje: 'Contacto no encontrado' });
        }

        res.json(contacto);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

module.exports = router;
