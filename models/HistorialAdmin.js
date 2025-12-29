const mongoose = require('mongoose');

const historialAdminSchema = new mongoose.Schema({
    adminId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Admin'
    },
    admin: {
        type: String,
        required: true
    },
    accion: {
        type: String,
        required: true
    },
    detalle: {
        type: String
    },
    fecha: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('HistorialAdmin', historialAdminSchema);
