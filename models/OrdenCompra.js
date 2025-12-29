const mongoose = require('mongoose');

const ordenCompraSchema = new mongoose.Schema({
    id: Number, // ID del frontend
    numero: {
        type: String,
        required: false // Cambiado a false - se genera al emitir
    },
    licitacionId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    licitacionTitulo: String, // Agregado
    propuestaId: mongoose.Schema.Types.Mixed,
    
    // Empresa
    empresaId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    empresaNombre: String,
    
    // Proveedor
    proveedorId: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    proveedorNombre: String,
    
    // Productos
    productos: [{
        productoId: mongoose.Schema.Types.Mixed,
        productoNombre: String,
        nombre: String,
        cantidad: Number,
        unidad: String,
        precio: Number,
        precioUnitario: Number,
        precioTotal: Number,
        descripcion: String
    }],
    
    // Totales
    subtotal: Number,
    impuestos: Number,
    total: Number,
    montoTotal: Number,
    moneda: {
        type: String,
        default: 'USD'
    },
    
    // Condiciones
    condicionesPago: String,
    plazoPago: Number,
    lugarEntrega: {
        direccion: String,
        ciudad: String,
        provincia: String,
        codigoPostal: String
    },
    fechaEntrega: Date,
    
    // Estado
    estado: {
        type: String,
        enum: ['pendiente', 'borrador', 'emitida', 'aceptada', 'confirmada', 'en_proceso', 'entregada', 'facturada', 'pagada', 'cancelada'],
        default: 'pendiente'
    },
    
    // Archivos
    archivoOC: mongoose.Schema.Types.Mixed, // PDF generado o subido
    archivoFactura: mongoose.Schema.Types.Mixed,
    facturas: [mongoose.Schema.Types.Mixed],
    
    // Fechas
    fechaCreacion: Date,
    fechaEmision: Date,
    fechaAceptacion: Date,
    fechaConfirmacion: Date,
    fechaEntregaReal: Date,
    fechaFactura: Date,
    
    // Observaciones
    observaciones: String,
    observacionesProveedor: String
}, {
    timestamps: true,
    strict: false
});

// Índices
ordenCompraSchema.index({ empresaId: 1, createdAt: -1 });
ordenCompraSchema.index({ proveedorId: 1, createdAt: -1 });
ordenCompraSchema.index({ licitacionId: 1 });
ordenCompraSchema.index({ numero: 1 });

module.exports = mongoose.model('OrdenCompra', ordenCompraSchema);
