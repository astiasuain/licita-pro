const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const usuarioSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'El email es requerido'],
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'La contraseña es requerida'],
        minlength: 6
    },
    role: {
        type: String,
        enum: ['empresa', 'proveedor'],
        required: true
    },
    nombre: {
        type: String,
        required: [true, 'El nombre es requerido']
    },
    nombreEmpresa: {
        type: String,
        required: [true, 'El nombre de empresa es requerido']
    },
    ruc: {
        type: String,
        required: [true, 'El RUC/CUIT es requerido']
    },
    telefono: String,
    direccion: String,
    ciudad: String,
    pais: String,
    logo: String,
    categorias: [String], // Para proveedores
    descripcion: String,
    verificado: {
        type: Boolean,
        default: false
    },
    activo: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

// Encriptar contraseña antes de guardar
usuarioSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Método para comparar contraseñas
usuarioSchema.methods.compararPassword = async function(passwordIngresada) {
    return await bcrypt.compare(passwordIngresada, this.password);
};

module.exports = mongoose.model('Usuario', usuarioSchema);
