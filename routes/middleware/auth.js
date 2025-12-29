const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// Proteger rutas - verificar token
const proteger = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Obtener token del header
            token = req.headers.authorization.split(' ')[1];

            // Verificar token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Obtener usuario del token
            req.usuario = await Usuario.findById(decoded.id).select('-password');

            if (!req.usuario) {
                return res.status(401).json({ mensaje: 'Usuario no encontrado' });
            }

            next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ mensaje: 'Token no válido' });
        }
    }

    if (!token) {
        return res.status(401).json({ mensaje: 'No autorizado, no hay token' });
    }
};

// Verificar rol
const autorizarRol = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.usuario.role)) {
            return res.status(403).json({ 
                mensaje: `El rol ${req.usuario.role} no tiene permiso para esta acción` 
            });
        }
        next();
    };
};

// Generar token JWT
const generarToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
};

module.exports = { proteger, autorizarRol, generarToken };
