const mongoose = require('mongoose');

const cotizacionProductoSchema = new mongoose.Schema({
    productoId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    productoNombre: String,
    cantidad: Number,
    precioUnitario: {
        type: Number,
        required: true
    },
    precioTotal: Number,
    observaciones: String,
    disponibilidad: String,
    tiempoEntrega: String
}, { _id: true });

const propuestaSchema = new mongoose.Schema({
    // === LICITACIÓN ===
    licitacionId: {
        type: mongoose.Schema.Types.Mixed,
        required: true,
        ref: 'Licitacion'
    },
    licitacionTitulo: String,
    
    // === PROVEEDOR ===
    proveedorId: {
        type: mongoose.Schema.Types.Mixed,
        required: true,
        ref: 'Usuario'
    },
    proveedorNombre: String,
    proveedorEmail: String,
    
    // === EMPRESA DESTINO ===
    empresaId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    empresaNombre: String,
    
    // === COTIZACIÓN ===
    cotizaciones: [cotizacionProductoSchema],
    montoTotal: {
        type: Number,
        default: 0
    },
    moneda: {
        type: String,
        default: 'ARS'
    },
    
    // === CONDICIONES ===
    formaPago: String,
    condicionEnvio: String,
    tiempoEntrega: String,
    validezOferta: String,
    observaciones: String,
    
    // === DOCUMENTOS ===
    documentos: [{
        nombre: String,
        tipo: String,
        archivo: String,
        fechaCarga: {
            type: Date,
            default: Date.now
        }
    }],
    
    // === ESTADO ===
    estado: {
        type: String,
        enum: ['pendiente', 'revisada', 'aceptada', 'rechazada'],
        default: 'pendiente'
    },
    
    // === FECHAS DE ESTADO ===
    fechaEnvio: {
        type: Date,
        default: Date.now
    },
    fechaRevision: {
        type: Date
    },
    fechaAceptacion: {
        type: Date
    },
    fechaRechazo: {
        type: Date
    },
    
    // === RECHAZO ===
    motivoRechazo: {
        type: String
    },
    
    // === ADJUDICACIÓN ===
    adjudicada: {
        type: Boolean,
        default: false
    },
    fechaAdjudicacion: {
        type: Date
    },
    
    // === METADATOS ===
    leida: {
        type: Boolean,
        default: false
    },
    fechaLectura: {
        type: Date
    }
}, {
    timestamps: true,
    strict: false
});

// Índices para mejorar performance
propuestaSchema.index({ licitacionId: 1 });
propuestaSchema.index({ proveedorId: 1 });
propuestaSchema.index({ empresaId: 1 });
propuestaSchema.index({ estado: 1 });
propuestaSchema.index({ fechaEnvio: -1 });
propuestaSchema.index({ adjudicada: 1 });

// Calcular monto total antes de guardar
propuestaSchema.pre('save', function(next) {
    if (this.cotizaciones && this.cotizaciones.length > 0) {
        this.montoTotal = this.cotizaciones.reduce((total, cot) => {
            return total + (cot.precioTotal || (cot.precioUnitario * (cot.cantidad || 1)));
        }, 0);
    }
    next();
});

module.exports = mongoose.model('Propuesta', propuestaSchema);
