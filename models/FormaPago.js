const mongoose = require('mongoose');

const formaPagoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String },
    activo: { type: Boolean, default: true }
}, {
    timestamps: true
});

module.exports = mongoose.model('FormaPago', formaPagoSchema);
