const mongoose = require('mongoose');

const documentoExigibleSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String },
    obligatorio: { type: Boolean, default: false },
    activo: { type: Boolean, default: true }
}, {
    timestamps: true
});

module.exports = mongoose.model('DocumentoExigible', documentoExigibleSchema);
