const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const { proteger, generarToken } = require('../middleware/auth');

// @route   POST /api/auth/registro
// @desc    Registrar nuevo usuario
// @access  Public
router.post('/registro', async (req, res) => {
    try {
        const { email, password, role, nombre, nombreEmpresa, ruc, telefono, direccion, categorias } = req.body;

        const usuarioExiste = await Usuario.findOne({ email });
        if (usuarioExiste) {
            return res.status(400).json({ mensaje: 'El email ya está registrado' });
        }

        const usuario = await Usuario.create({
            email,
            password,
            role,
            nombre,
            nombreEmpresa,
            ruc,
            telefono,
            direccion,
            categorias: categorias || []
        });

        res.status(201).json({
            _id: usuario._id,
            email: usuario.email,
            nombre: usuario.nombre,
            nombreEmpresa: usuario.nombreEmpresa,
            role: usuario.role,
            token: generarToken(usuario._id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor', error: error.message });
    }
});

// @route   POST /api/auth/login
// @desc    Iniciar sesión
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const usuario = await Usuario.findOne({ email });
        if (!usuario) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });
        }

        const passwordValido = await usuario.compararPassword(password);
        if (!passwordValido) {
            return res.status(401).json({ mensaje: 'Credenciales inválidas' });
        }

        if (!usuario.activo) {
            return res.status(401).json({ mensaje: 'Usuario desactivado' });
        }

        res.json({
            _id: usuario._id,
            email: usuario.email,
            nombre: usuario.nombre,
            nombreEmpresa: usuario.nombreEmpresa,
            role: usuario.role,
            token: generarToken(usuario._id)
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/auth/perfil
// @desc    Obtener perfil del usuario actual
// @access  Private
router.get('/perfil', proteger, async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.usuario._id).select('-password');
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   PUT /api/auth/perfil
// @desc    Actualizar perfil
// @access  Private
router.put('/perfil', proteger, async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.usuario._id);

        if (usuario) {
            usuario.nombre = req.body.nombre || usuario.nombre;
            usuario.nombreEmpresa = req.body.nombreEmpresa || usuario.nombreEmpresa;
            usuario.telefono = req.body.telefono || usuario.telefono;
            usuario.direccion = req.body.direccion || usuario.direccion;
            usuario.ciudad = req.body.ciudad || usuario.ciudad;
            usuario.pais = req.body.pais || usuario.pais;
            usuario.descripcion = req.body.descripcion || usuario.descripcion;
            usuario.categorias = req.body.categorias || usuario.categorias;
            
            if (req.body.logo) {
                usuario.logo = req.body.logo;
            }

            if (req.body.password) {
                usuario.password = req.body.password;
            }

            const usuarioActualizado = await usuario.save();

            res.json({
                _id: usuarioActualizado._id,
                email: usuarioActualizado.email,
                nombre: usuarioActualizado.nombre,
                nombreEmpresa: usuarioActualizado.nombreEmpresa,
                role: usuarioActualizado.role,
                token: generarToken(usuarioActualizado._id)
            });
        } else {
            res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

module.exports = router;
