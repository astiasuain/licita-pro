const mongoose = require('mongoose');

const rubroSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    activo: { type: Boolean, default: true }
}, {
    timestamps: true
});

module.exports = mongoose.model('Rubro', rubroSchema);
