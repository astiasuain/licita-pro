const mongoose = require('mongoose');

const invitacionSchema = new mongoose.Schema({
    // Licitación
    licitacionId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    licitacionTitulo: String,
    
    // Empresa que invita
    empresaId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    empresaNombre: String,
    
    // Proveedor invitado
    proveedorId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    proveedorNombre: String,
    proveedorEmail: String,
    
    // Estado
    estado: {
        type: String,
        enum: ['pendiente', 'aceptada', 'rechazada', 'expirada'],
        default: 'pendiente'
    },
    
    // Mensaje personalizado
    mensaje: String,
    
    // Fechas
    fechaRespuesta: Date,
    fechaExpiracion: Date
}, {
    timestamps: true,
    strict: false
});

// Índices
invitacionSchema.index({ licitacionId: 1 });
invitacionSchema.index({ proveedorId: 1, estado: 1 });

module.exports = mongoose.model('Invitacion', invitacionSchema);
