const mongoose = require('mongoose');

const calificacionSchema = new mongoose.Schema({
    // Quien califica
    calificadorId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    calificadorNombre: String,
    calificadorTipo: {
        type: String,
        enum: ['empresa', 'proveedor']
    },
    
    // Quien es calificado
    calificadoId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    calificadoNombre: String,
    calificadoTipo: {
        type: String,
        enum: ['empresa', 'proveedor']
    },
    
    // Contexto
    licitacionId: mongoose.Schema.Types.Mixed,
    licitacionTitulo: String,
    ordenCompraId: mongoose.Schema.Types.Mixed,
    
    // Calificación
    puntuacion: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comentario: String,
    
    // Aspectos específicos (opcional)
    aspectos: {
        cumplimiento: Number,
        calidad: Number,
        comunicacion: Number,
        puntualidad: Number
    }
}, {
    timestamps: true,
    strict: false
});

// Índices
calificacionSchema.index({ calificadoId: 1 });
calificacionSchema.index({ licitacionId: 1 });

module.exports = mongoose.model('Calificacion', calificacionSchema);
