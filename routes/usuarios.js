const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');

// @route   GET /api/usuarios
// @desc    Obtener usuarios (con filtros)
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { role, activo, search } = req.query;
        let query = {};

        if (role) query.role = role;
        if (activo !== undefined) query.activo = activo === 'true';
        if (search) {
            query.$or = [
                { nombre: { $regex: search, $options: 'i' } },
                { nombreEmpresa: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }

        const usuarios = await Usuario.find(query)
            .select('-password')
            .sort({ createdAt: -1 });
            
        res.json(usuarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/usuarios/:id
// @desc    Obtener usuario por ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findById(req.params.id).select('-password');
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }
        res.json(usuario);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   PUT /api/usuarios/:id
// @desc    Actualizar perfil de usuario
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const { 
            nombre, 
            nombreEmpresa,
            razonSocial,
            telefono, 
            direccion, 
            ciudad,
            provincia,
            codigoPostal,
            pais, 
            descripcion, 
            categorias,
            rubros,
            logo,
            ruc,
            cuit,
            email,
            web,
            sitioWeb,
            linkedin,
            certificaciones,
            experiencia,
            empleados,
            documentos
        } = req.body;

        const updateData = {};
        
        if (nombre) updateData.nombre = nombre;
        if (nombreEmpresa) updateData.nombreEmpresa = nombreEmpresa;
        if (razonSocial) updateData.razonSocial = razonSocial;
        if (telefono) updateData.telefono = telefono;
        if (direccion) updateData.direccion = direccion;
        if (ciudad) updateData.ciudad = ciudad;
        if (provincia) updateData.provincia = provincia;
        if (codigoPostal) updateData.codigoPostal = codigoPostal;
        if (pais) updateData.pais = pais;
        if (descripcion) updateData.descripcion = descripcion;
        if (categorias) updateData.categorias = categorias;
        if (rubros) updateData.rubros = rubros;
        if (logo) updateData.logo = logo;
        if (ruc) updateData.ruc = ruc;
        if (cuit) updateData.cuit = cuit;
        if (email) updateData.email = email;
        if (web) updateData.web = web;
        if (sitioWeb) updateData.sitioWeb = sitioWeb;
        if (linkedin) updateData.linkedin = linkedin;
        if (certificaciones) updateData.certificaciones = certificaciones;
        if (experiencia) updateData.experiencia = experiencia;
        if (empleados) updateData.empleados = empleados;
        if (documentos) updateData.documentos = documentos;

        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).select('-password');

        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json(usuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar usuario' });
    }
});

// @route   PUT /api/usuarios/:id/password
// @desc    Cambiar contraseña
// @access  Public
router.put('/:id/password', async (req, res) => {
    try {
        const { passwordActual, passwordNuevo } = req.body;

        const usuario = await Usuario.findById(req.params.id);
        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        // Verificar contraseña actual
        const passwordValido = await usuario.compararPassword(passwordActual);
        if (!passwordValido) {
            return res.status(400).json({ mensaje: 'Contraseña actual incorrecta' });
        }

        // Actualizar contraseña
        usuario.password = passwordNuevo;
        await usuario.save();

        res.json({ mensaje: 'Contraseña actualizada correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al cambiar contraseña' });
    }
});

// @route   PUT /api/usuarios/:id/logo
// @desc    Actualizar logo/foto de perfil
// @access  Public
router.put('/:id/logo', async (req, res) => {
    try {
        const { logo } = req.body;

        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            { logo },
            { new: true }
        ).select('-password');

        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json(usuario);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al actualizar logo' });
    }
});

// @route   DELETE /api/usuarios/:id
// @desc    Desactivar usuario (soft delete)
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            { activo: false },
            { new: true }
        );

        if (!usuario) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json({ mensaje: 'Usuario desactivado' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al desactivar usuario' });
    }
});

module.exports = router;
