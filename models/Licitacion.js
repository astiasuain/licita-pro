const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    descripcion: String,
    cantidad: {
        type: Number,
        required: true
    },
    unidad: String,
    especificaciones: String,
    // Campos para adjudicación por producto
    adjudicado: {
        type: Boolean,
        default: false
    },
    proveedorAdjudicado: {
        type: mongoose.Schema.Types.Mixed
    },
    propuestaAdjudicada: {
        type: mongoose.Schema.Types.Mixed
    },
    precioAdjudicado: Number,
    fechaAdjudicacion: Date
}, { _id: true });

const documentoSchema = new mongoose.Schema({
    nombre: String,
    tipo: String,
    archivo: String,
    obligatorio: {
        type: Boolean,
        default: false
    },
    fechaCarga: {
        type: Date,
        default: Date.now
    }
}, { _id: true });

const licitacionSchema = new mongoose.Schema({
    // === IDENTIFICACIÓN ===
    titulo: {
        type: String,
        required: [true, 'El título es requerido'],
        trim: true
    },
    descripcion: {
        type: String,
        trim: true
    },
    numero: {
        type: String,
        unique: true,
        sparse: true
    },
    
    // === EMPRESA CREADORA ===
    empresaId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    empresaNombre: {
        type: String
    },
    
    // === TIPO Y ESTADO ===
    tipo: {
        type: String,
        enum: ['abierta', 'cerrada'],
        default: 'abierta'
    },
    estado: {
        type: String,
        enum: ['abierta', 'vencida', 'cerrada', 'adjudicada', 'cancelada'],
        default: 'abierta'
    },
    
    // === CATEGORIZACIÓN ===
    categoria: {
        type: mongoose.Schema.Types.Mixed
    },
    categoriaId: {
        type: mongoose.Schema.Types.Mixed
    },
    categoriaNombre: String,
    rubro: {
        type: mongoose.Schema.Types.Mixed
    },
    rubroId: {
        type: mongoose.Schema.Types.Mixed
    },
    rubroNombre: String,
    
    // === PRODUCTOS ===
    productos: [productoSchema],
    
    // === CONDICIONES ===
    formaPago: {
        type: mongoose.Schema.Types.Mixed
    },
    formaPagoId: {
        type: mongoose.Schema.Types.Mixed
    },
    formaPagoNombre: String,
    condicionEnvio: {
        type: mongoose.Schema.Types.Mixed
    },
    condicionEnvioId: {
        type: mongoose.Schema.Types.Mixed
    },
    condicionEnvioNombre: String,
    lugarEntrega: {
        type: mongoose.Schema.Types.Mixed
    },
    
    // === DOCUMENTOS ===
    documentos: [documentoSchema],
    documentosExigidos: [{
        type: mongoose.Schema.Types.Mixed
    }],
    
    // === FECHAS ===
    fechaPublicacion: {
        type: Date,
        default: Date.now
    },
    fechaLimite: {
        type: Date,
        required: [true, 'La fecha límite es requerida']
    },
    fechaCierre: {
        type: Date
    },
    fechaAdjudicacion: {
        type: Date
    },
    
    // === ADJUDICACIÓN GENERAL ===
    adjudicacion: {
        proveedorId: mongoose.Schema.Types.Mixed,
        proveedorNombre: String,
        propuestaId: mongoose.Schema.Types.Mixed,
        fecha: Date,
        observaciones: String
    },
    proveedorAdjudicadoNombre: {
        type: String
    },
    
    // === CANCELACIÓN ===
    motivoCancelacion: {
        type: String
    },
    fechaCancelacion: {
        type: Date
    },
    
    // === PROVEEDORES INVITADOS (licitación cerrada) ===
    proveedoresInvitados: [{
        proveedorId: mongoose.Schema.Types.Mixed,
        proveedorNombre: String,
        email: String,
        fechaInvitacion: Date,
        estado: {
            type: String,
            enum: ['pendiente', 'aceptada', 'rechazada'],
            default: 'pendiente'
        }
    }],
    
    // === METADATOS ===
    visitas: {
        type: Number,
        default: 0
    },
    cantidadPropuestas: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true,
    strict: false // Mantener para compatibilidad con campos adicionales
});

// Índices para mejorar performance
licitacionSchema.index({ empresaId: 1 });
licitacionSchema.index({ estado: 1 });
licitacionSchema.index({ tipo: 1 });
licitacionSchema.index({ fechaLimite: 1 });
licitacionSchema.index({ fechaPublicacion: -1 });
licitacionSchema.index({ categoriaId: 1 });
licitacionSchema.index({ rubroId: 1 });
licitacionSchema.index({ 'proveedoresInvitados.proveedorId': 1 });

module.exports = mongoose.model('Licitacion', licitacionSchema);
