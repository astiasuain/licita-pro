const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const subUsuarioSchema = new mongoose.Schema({
    // === EMPRESA PADRE ===
    empresaId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    },
    
    // === DATOS DE ACCESO ===
    email: {
        type: String,
        required: [true, 'El email es requerido'],
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'La contraseña es requerida'],
        minlength: 6,
        select: false
    },
    
    // === DATOS PERSONALES ===
    nombre: {
        type: String,
        required: [true, 'El nombre es requerido'],
        trim: true
    },
    apellido: {
        type: String,
        trim: true
    },
    telefono: {
        type: String,
        trim: true
    },
    cargo: {
        type: String,
        trim: true
    },
    avatar: {
        type: String
    },
    foto: {
        type: String
    },
    area: {
        type: String,
        default: 'General'
    },

    // === ROL Y PERMISOS ===
    rolInterno: {
        type: String,
        enum: ['admin', 'comprador', 'visualizador', 'gestor', 'personalizado'],
        default: 'visualizador'
    },
    permisos: {
        // Licitaciones
        verLicitaciones: { type: Boolean, default: true },
        crearLicitaciones: { type: Boolean, default: false },
        editarLicitaciones: { type: Boolean, default: false },
        eliminarLicitaciones: { type: Boolean, default: false },
        adjudicarLicitaciones: { type: Boolean, default: false },
        
        // Propuestas
        verPropuestas: { type: Boolean, default: true },
        evaluarPropuestas: { type: Boolean, default: false },
        
        // Órdenes de compra
        verOrdenes: { type: Boolean, default: true },
        crearOrdenes: { type: Boolean, default: false },
        editarOrdenes: { type: Boolean, default: false },
        aprobarOrdenes: { type: Boolean, default: false },
        
        // Proveedores
        verProveedores: { type: Boolean, default: true },
        invitarProveedores: { type: Boolean, default: false },
        calificarProveedores: { type: Boolean, default: false },
        
        // Mensajes
        verMensajes: { type: Boolean, default: true },
        enviarMensajes: { type: Boolean, default: false },
        
        // Reportes
        verReportes: { type: Boolean, default: false },
        exportarReportes: { type: Boolean, default: false },
        
        // Configuración
        verConfiguracion: { type: Boolean, default: false },
        editarConfiguracion: { type: Boolean, default: false },
        
        // Usuarios
        verUsuarios: { type: Boolean, default: false },
        gestionarUsuarios: { type: Boolean, default: false }
    },
    
    // === ESTADO ===
    activo: {
        type: Boolean,
        default: true
    },
    bloqueado: {
        type: Boolean,
        default: false
    },
    motivoBloqueo: {
        type: String
    },
    fechaBloqueo: {
        type: Date
    },
    
    // === ACTIVIDAD ===
    ultimoAcceso: {
        type: Date
    },
    intentosFallidos: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Índice único compuesto: email único por empresa
subUsuarioSchema.index({ empresaId: 1, email: 1 }, { unique: true });
subUsuarioSchema.index({ empresaId: 1 });
subUsuarioSchema.index({ email: 1 });
subUsuarioSchema.index({ activo: 1 });

// Encriptar contraseña antes de guardar
subUsuarioSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Método para comparar contraseñas
subUsuarioSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// Método para aplicar permisos según rol
subUsuarioSchema.methods.aplicarPermisosRol = function() {
    const permisosRol = {
        admin: {
            verLicitaciones: true, crearLicitaciones: true, editarLicitaciones: true,
            eliminarLicitaciones: true, adjudicarLicitaciones: true,
            verPropuestas: true, evaluarPropuestas: true,
            verOrdenes: true, crearOrdenes: true, editarOrdenes: true, aprobarOrdenes: true,
            verProveedores: true, invitarProveedores: true, calificarProveedores: true,
            verMensajes: true, enviarMensajes: true,
            verReportes: true, exportarReportes: true,
            verConfiguracion: true, editarConfiguracion: true,
            verUsuarios: true, gestionarUsuarios: true
        },
        comprador: {
            verLicitaciones: true, crearLicitaciones: true, editarLicitaciones: true,
            eliminarLicitaciones: false, adjudicarLicitaciones: true,
            verPropuestas: true, evaluarPropuestas: true,
            verOrdenes: true, crearOrdenes: true, editarOrdenes: true, aprobarOrdenes: false,
            verProveedores: true, invitarProveedores: true, calificarProveedores: true,
            verMensajes: true, enviarMensajes: true,
            verReportes: true, exportarReportes: false,
            verConfiguracion: false, editarConfiguracion: false,
            verUsuarios: false, gestionarUsuarios: false
        },
        visualizador: {
            verLicitaciones: true, crearLicitaciones: false, editarLicitaciones: false,
            eliminarLicitaciones: false, adjudicarLicitaciones: false,
            verPropuestas: true, evaluarPropuestas: false,
            verOrdenes: true, crearOrdenes: false, editarOrdenes: false, aprobarOrdenes: false,
            verProveedores: true, invitarProveedores: false, calificarProveedores: false,
            verMensajes: true, enviarMensajes: false,
            verReportes: true, exportarReportes: false,
            verConfiguracion: false, editarConfiguracion: false,
            verUsuarios: false, gestionarUsuarios: false
        },
        gestor: {
            verLicitaciones: true, crearLicitaciones: true, editarLicitaciones: true,
            eliminarLicitaciones: false, adjudicarLicitaciones: false,
            verPropuestas: true, evaluarPropuestas: false,
            verOrdenes: true, crearOrdenes: true, editarOrdenes: true, aprobarOrdenes: false,
            verProveedores: true, invitarProveedores: true, calificarProveedores: false,
            verMensajes: true, enviarMensajes: true,
            verReportes: true, exportarReportes: true,
            verConfiguracion: false, editarConfiguracion: false,
            verUsuarios: false, gestionarUsuarios: false
        }
    };
    
    if (this.rolInterno !== 'personalizado' && permisosRol[this.rolInterno]) {
        this.permisos = permisosRol[this.rolInterno];
    }
};

module.exports = mongoose.model('SubUsuario', subUsuarioSchema);
