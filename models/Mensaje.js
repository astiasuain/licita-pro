const mongoose = require('mongoose');

const mensajeSchema = new mongoose.Schema({
    licitacionId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    emisorId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    receptorId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    emisorNombre: String,
    receptorNombre: String,
    emisorRole: String,
    mensaje: {
        type: String,
        required: true
    },
    leido: {
        type: Boolean,
        default: false
    },
    adjuntos: [mongoose.Schema.Types.Mixed]
}, {
    timestamps: true,
    strict: false
});

// Índice para búsquedas rápidas
mensajeSchema.index({ licitacionId: 1, createdAt: -1 });

module.exports = mongoose.model('Mensaje', mensajeSchema);
