const mongoose = require('mongoose');

const notificacionSchema = new mongoose.Schema({
    usuarioId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    tipo: {
        type: String,
        default: 'general'
    },
    titulo: {
        type: String,
        required: true
    },
    mensaje: {
        type: String,
        required: true
    },
    licitacionId: mongoose.Schema.Types.Mixed,
    propuestaId: mongoose.Schema.Types.Mixed,
    leida: {
        type: Boolean,
        default: false
    },
    url: String
}, {
    timestamps: true,
    strict: false
});

// Índice para obtener notificaciones de usuario
notificacionSchema.index({ usuarioId: 1, createdAt: -1 });

module.exports = mongoose.model('Notificacion', notificacionSchema);
