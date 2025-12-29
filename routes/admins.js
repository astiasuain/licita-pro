const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const bcrypt = require('bcryptjs');

// @route   GET /api/admins
// @desc    Obtener todos los admins
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { estado, rol } = req.query;
        let query = {};
        
        if (estado) query.estado = estado;
        if (rol) query.rol = rol;
        
        const admins = await Admin.find(query)
            .select('-password')
            .sort({ createdAt: -1 });
            
        res.json(admins);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/admins/:id
// @desc    Obtener admin por ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const admin = await Admin.findById(req.params.id).select('-password');
        if (!admin) {
            return res.status(404).json({ mensaje: 'Admin no encontrado' });
        }
        res.json(admin);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/admins/login
// @desc    Login de admin
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const admin = await Admin.findOne({ email: email.toLowerCase() });
        
        if (!admin) {
            return res.status(400).json({ mensaje: 'Email o contraseña incorrectos' });
        }
        
        const passwordValido = await admin.compararPassword(password);
        if (!passwordValido) {
            return res.status(400).json({ mensaje: 'Email o contraseña incorrectos' });
        }
        
        if (admin.estado === 'pendiente') {
            return res.status(400).json({ mensaje: 'Tu solicitud está pendiente de aprobación' });
        }
        
        if (admin.estado === 'rechazado') {
            return res.status(400).json({ mensaje: 'Tu solicitud fue rechazada' });
        }
        
        // Devolver admin sin password
        const adminResponse = admin.toObject();
        delete adminResponse.password;
        
        res.json(adminResponse);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/admins/register
// @desc    Registrar nuevo admin
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { nombre, apellido, cargo, email, password } = req.body;
        
        // Verificar si ya existe
        const existeAdmin = await Admin.findOne({ email: email.toLowerCase() });
        if (existeAdmin) {
            return res.status(400).json({ mensaje: 'Este email ya está registrado' });
        }
        
        const nuevoAdmin = await Admin.create({
            nombre,
            apellido,
            cargo,
            email: email.toLowerCase(),
            password,
            rol: 'admin',
            estado: 'pendiente'
        });
        
        // Devolver sin password
        const adminResponse = nuevoAdmin.toObject();
        delete adminResponse.password;
        
        res.status(201).json(adminResponse);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al registrar admin' });
    }
});

// @route   POST /api/admins/init
// @desc    Crear super admin inicial si no existe
// @access  Public
router.post('/init', async (req, res) => {
    try {
        const existeSuperAdmin = await Admin.findOne({ rol: 'superadmin' });
        
        if (existeSuperAdmin) {
            return res.json({ mensaje: 'Super admin ya existe', existe: true });
        }
        
        const superAdmin = await Admin.create({
            nombre: 'Admin',
            apellido: 'Principal',
            cargo: 'Super Administrador',
            email: 'admin@licitapro.com',
            password: 'admin123',
            rol: 'superadmin',
            estado: 'aprobado'
        });
        
        res.status(201).json({ mensaje: 'Super admin creado', existe: false });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al crear super admin' });
    }
});

// @route   PUT /api/admins/:id
// @desc    Actualizar admin
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const { nombre, apellido, cargo, rol, estado } = req.body;
        
        const updateData = {};
        if (nombre) updateData.nombre = nombre;
        if (apellido) updateData.apellido = apellido;
        if (cargo) updateData.cargo = cargo;
        if (rol) updateData.rol = rol;
        if (estado) updateData.estado = estado;
        
        const admin = await Admin.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).select('-password');
        
        if (!admin) {
            return res.status(404).json({ mensaje: 'Admin no encontrado' });
        }
        
        res.json(admin);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar admin' });
    }
});

// @route   PUT /api/admins/:id/aprobar
// @desc    Aprobar admin
// @access  Public
router.put('/:id/aprobar', async (req, res) => {
    try {
        const admin = await Admin.findByIdAndUpdate(
            req.params.id,
            { estado: 'aprobado' },
            { new: true }
        ).select('-password');
        
        if (!admin) {
            return res.status(404).json({ mensaje: 'Admin no encontrado' });
        }
        
        res.json(admin);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al aprobar admin' });
    }
});

// @route   PUT /api/admins/:id/rechazar
// @desc    Rechazar admin
// @access  Public
router.put('/:id/rechazar', async (req, res) => {
    try {
        const admin = await Admin.findByIdAndUpdate(
            req.params.id,
            { estado: 'rechazado' },
            { new: true }
        ).select('-password');
        
        if (!admin) {
            return res.status(404).json({ mensaje: 'Admin no encontrado' });
        }
        
        res.json(admin);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al rechazar admin' });
    }
});

// @route   DELETE /api/admins/:id
// @desc    Eliminar admin
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const admin = await Admin.findByIdAndDelete(req.params.id);
        
        if (!admin) {
            return res.status(404).json({ mensaje: 'Admin no encontrado' });
        }
        
        res.json({ mensaje: 'Admin eliminado' });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar admin' });
    }
});

module.exports = router;
