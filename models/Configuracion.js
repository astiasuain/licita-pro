const mongoose = require('mongoose');

// Schema para Categorías
const categoriaSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    activo: { type: Boolean, default: true }
}, { _id: true });

// Schema para Rubros
const rubroSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    activo: { type: Boolean, default: true }
}, { _id: true });

// Schema para Formas de Pago
const formaPagoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String },
    activo: { type: Boolean, default: true }
}, { _id: true });

// Schema para Condiciones de Envío
const condicionEnvioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String },
    activo: { type: Boolean, default: true }
}, { _id: true });

// Schema para Documentos Exigibles
const documentoExigibleSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String },
    obligatorio: { type: Boolean, default: false },
    activo: { type: Boolean, default: true }
}, { _id: true });

// Schema para Permisos
const permisoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String },
    aplicaA: { type: String, enum: ['empresa', 'proveedor', 'ambos'], default: 'ambos' },
    activo: { type: Boolean, default: true }
}, { _id: true });

// Schema principal de Configuración
const configuracionSchema = new mongoose.Schema({
    tipo: { 
        type: String, 
        required: true, 
        unique: true,
        default: 'sistema'
    },
    categorias: [categoriaSchema],
    rubros: [rubroSchema],
    formasPago: [formaPagoSchema],
    condicionesEnvio: [condicionEnvioSchema],
    documentosExigibles: [documentoExigibleSchema],
    permisos: [permisoSchema],
    settings: {
        categorias: { type: Boolean, default: true },
        rubros: { type: Boolean, default: true },
        formasPago: { type: Boolean, default: true },
        condicionesEnvio: { type: Boolean, default: true },
        documentos: { type: Boolean, default: true },
        permisos: { type: Boolean, default: true }
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Configuracion', configuracionSchema);
