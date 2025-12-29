const mongoose = require('mongoose');

const condicionEnvioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String },
    activo: { type: Boolean, default: true }
}, {
    timestamps: true
});

module.exports = mongoose.model('CondicionEnvio', condicionEnvioSchema);
