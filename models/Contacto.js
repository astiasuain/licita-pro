const mongoose = require('mongoose');

const contactoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    apellido: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    telefono: String,
    empresa: {
        type: String,
        required: true
    },
    tipo: {
        type: String,
        enum: ['empresa', 'proveedor', 'demo', 'soporte', 'otro', ''],
        default: ''
    },
    mensaje: {
        type: String,
        required: true
    },
    leido: {
        type: Boolean,
        default: false
    },
    respondido: {
        type: Boolean,
        default: false
    },
    notas: String
}, {
    timestamps: true
});

module.exports = mongoose.model('Contacto', contactoSchema);
