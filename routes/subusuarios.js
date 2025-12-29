const express = require('express');
const router = express.Router();
const SubUsuario = require('../models/SubUsuario');
const Usuario = require('../models/Usuario');
const { proteger, generarToken } = require('../middleware/auth');

// @route   GET /api/subusuarios/:empresaId
// @desc    Obtener todos los sub-usuarios de una empresa
// @access  Private
router.get('/:empresaId', proteger, async (req, res) => {
    try {
        const subUsuarios = await SubUsuario.find({ empresaId: req.params.empresaId })
            .select('-password')
            .sort({ createdAt: -1 });
        res.json(subUsuarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   GET /api/subusuarios/detalle/:id
// @desc    Obtener un sub-usuario por ID
// @access  Private
router.get('/detalle/:id', proteger, async (req, res) => {
    try {
        const subUsuario = await SubUsuario.findById(req.params.id).select('-password');
        if (!subUsuario) {
            return res.status(404).json({ mensaje: 'Sub-usuario no encontrado' });
        }
        res.json(subUsuario);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   POST /api/subusuarios
// @desc    Crear nuevo sub-usuario
// @access  Private
router.post('/', proteger, async (req, res) => {
    try {
        // Aceptar tanto 'name' como 'nombre' para compatibilidad
        const { empresaId, name, nombre, email, password, area, rolInterno, foto, permisos } = req.body;
        const nombreFinal = nombre || name;

        // Verificar que la empresa existe
        const empresa = await Usuario.findById(empresaId);
        if (!empresa) {
            return res.status(404).json({ mensaje: 'Empresa no encontrada' });
        }

        // Verificar email único (en usuarios principales y sub-usuarios)
        const emailExisteUsuario = await Usuario.findOne({ email: email.toLowerCase() });
        if (emailExisteUsuario) {
            return res.status(400).json({ mensaje: 'Ya existe un usuario con ese email' });
        }

        const emailExisteSubUsuario = await SubUsuario.findOne({ email: email.toLowerCase() });
        if (emailExisteSubUsuario) {
            return res.status(400).json({ mensaje: 'Ya existe un usuario con ese email' });
        }

        const nuevoSubUsuario = await SubUsuario.create({
            empresaId,
            nombre: nombreFinal,
            email: email.toLowerCase(),
            password,
            area: area || 'General',
            rolInterno: rolInterno || 'visualizador',
            foto,
            permisos: permisos || {},
            activo: true,
            bloqueado: false
        });
        
        // Devolver sin password
        const subUsuarioResponse = nuevoSubUsuario.toObject();
        delete subUsuarioResponse.password;
        
        res.status(201).json(subUsuarioResponse);
    } catch (error) {
        console.error(error);
        if (error.code === 11000) {
            return res.status(400).json({ mensaje: 'Ya existe un usuario con ese email' });
        }
        res.status(500).json({ mensaje: 'Error al crear sub-usuario' });
    }
});

// @route   POST /api/subusuarios/login
// @desc    Login de sub-usuario
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Incluir password en la consulta (tiene select: false)
        const subUsuario = await SubUsuario.findOne({ email: email.toLowerCase() }).select('+password');

        if (!subUsuario) {
            return res.status(400).json({ mensaje: 'Email o contraseña incorrectos' });
        }

        // Usar el método correcto: matchPassword
        const passwordValido = await subUsuario.matchPassword(password);
        if (!passwordValido) {
            return res.status(400).json({ mensaje: 'Email o contraseña incorrectos' });
        }

        if (!subUsuario.activo) {
            return res.status(400).json({ mensaje: 'Usuario desactivado' });
        }

        // Verificar si está bloqueado
        if (subUsuario.bloqueado) {
            return res.status(400).json({ mensaje: 'Usuario bloqueado. Contacte al administrador.' });
        }

        // Actualizar último acceso sin validación (para datos legacy con 'name' en vez de 'nombre')
        await SubUsuario.findByIdAndUpdate(subUsuario._id, {
            ultimoAcceso: new Date(),
            intentosFallidos: 0
        });

        // Obtener datos de la empresa
        const empresa = await Usuario.findById(subUsuario.empresaId).select('-password');

        // Devolver sub-usuario sin password
        const subUsuarioResponse = subUsuario.toObject();
        delete subUsuarioResponse.password;
        subUsuarioResponse.empresa = empresa;
        subUsuarioResponse.esSubUsuario = true;
        // Generar token JWT
        subUsuarioResponse.token = generarToken(subUsuario._id);

        res.json(subUsuarioResponse);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error en el servidor' });
    }
});

// @route   PUT /api/subusuarios/:id
// @desc    Actualizar sub-usuario
// @access  Private
router.put('/:id', proteger, async (req, res) => {
    try {
        // Aceptar tanto 'name' como 'nombre' para compatibilidad
        const { name, nombre, email, password, area, rolInterno, foto, permisos, activo, bloqueado } = req.body;
        const nombreFinal = nombre || name;

        const subUsuario = await SubUsuario.findById(req.params.id);
        if (!subUsuario) {
            return res.status(404).json({ mensaje: 'Sub-usuario no encontrado' });
        }

        // Si cambia el email, verificar que no exista
        if (email && email.toLowerCase() !== subUsuario.email) {
            const emailExiste = await Usuario.findOne({ email: email.toLowerCase() }) ||
                               await SubUsuario.findOne({ email: email.toLowerCase(), _id: { $ne: req.params.id } });
            if (emailExiste) {
                return res.status(400).json({ mensaje: 'Ya existe un usuario con ese email' });
            }
            subUsuario.email = email.toLowerCase();
        }

        if (nombreFinal) subUsuario.nombre = nombreFinal;
        if (area) subUsuario.area = area;
        if (rolInterno) subUsuario.rolInterno = rolInterno;
        if (foto !== undefined) subUsuario.foto = foto;
        if (permisos) subUsuario.permisos = { ...subUsuario.permisos, ...permisos };
        if (activo !== undefined) subUsuario.activo = activo;
        if (bloqueado !== undefined) subUsuario.bloqueado = bloqueado;
        
        // Si hay nueva contraseña, actualizarla (se encriptará en pre-save)
        if (password && password.length >= 4) {
            subUsuario.password = password;
        }
        
        await subUsuario.save();
        
        // Devolver sin password
        const subUsuarioResponse = subUsuario.toObject();
        delete subUsuarioResponse.password;
        
        res.json(subUsuarioResponse);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al actualizar sub-usuario' });
    }
});

// @route   DELETE /api/subusuarios/:id
// @desc    Eliminar sub-usuario
// @access  Private
router.delete('/:id', proteger, async (req, res) => {
    try {
        const subUsuario = await SubUsuario.findByIdAndDelete(req.params.id);
        
        if (!subUsuario) {
            return res.status(404).json({ mensaje: 'Sub-usuario no encontrado' });
        }
        
        res.json({ mensaje: 'Sub-usuario eliminado correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al eliminar sub-usuario' });
    }
});

// @route   PUT /api/subusuarios/:id/toggle
// @desc    Activar/Desactivar sub-usuario
// @access  Private
router.put('/:id/toggle', proteger, async (req, res) => {
    try {
        const subUsuario = await SubUsuario.findById(req.params.id);
        
        if (!subUsuario) {
            return res.status(404).json({ mensaje: 'Sub-usuario no encontrado' });
        }
        
        subUsuario.activo = !subUsuario.activo;
        await subUsuario.save();
        
        const subUsuarioResponse = subUsuario.toObject();
        delete subUsuarioResponse.password;
        
        res.json(subUsuarioResponse);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al cambiar estado del sub-usuario' });
    }
});

// @route   PUT /api/subusuarios/:id/bloquear
// @desc    Bloquear/Desbloquear sub-usuario
// @access  Private
router.put('/:id/bloquear', proteger, async (req, res) => {
    try {
        const subUsuario = await SubUsuario.findById(req.params.id);
        
        if (!subUsuario) {
            return res.status(404).json({ mensaje: 'Sub-usuario no encontrado' });
        }
        
        subUsuario.bloqueado = !subUsuario.bloqueado;
        await subUsuario.save();
        
        const subUsuarioResponse = subUsuario.toObject();
        delete subUsuarioResponse.password;
        
        res.json(subUsuarioResponse);
    } catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: 'Error al cambiar estado del sub-usuario' });
    }
});

module.exports = router;
