# 🚀 LicitaPro - Sistema de Licitaciones

Plataforma completa para gestión de licitaciones empresariales.

## 📋 Características

- ✅ Registro y login de usuarios (empresas y proveedores)
- ✅ Crear y publicar licitaciones
- ✅ Enviar y recibir propuestas
- ✅ Chat en tiempo real
- ✅ Notificaciones
- ✅ Adjudicación por producto o general
- ✅ Órdenes de compra
- ✅ Calificaciones y ratings
- ✅ Invitaciones a licitaciones cerradas
- ✅ Gestión de perfil

## 🛠️ Instalación Local

```bash
# Clonar repositorio
git clone https://github.com/TU_USUARIO/licitapro.git
cd licitapro

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tu MONGODB_URI

# Iniciar servidor
npm run dev
```

## 🌐 Deploy en Railway

1. Crear cuenta en [railway.app](https://railway.app)
2. New Project → Deploy from GitHub repo
3. Agregar variables de entorno:
   - `MONGODB_URI` = tu connection string de MongoDB Atlas
   - `JWT_SECRET` = una clave secreta

## 📁 Estructura

```
licitapro/
├── config/database.js
├── middleware/auth.js
├── models/
│   ├── Usuario.js
│   ├── Licitacion.js
│   ├── Propuesta.js
│   ├── Mensaje.js
│   ├── Notificacion.js
│   ├── OrdenCompra.js
│   ├── Calificacion.js
│   └── Invitacion.js
├── routes/
│   ├── auth.js
│   ├── usuarios.js
│   ├── licitaciones.js
│   ├── propuestas.js
│   ├── mensajes.js
│   ├── notificaciones.js
│   ├── ordenesCompra.js
│   ├── calificaciones.js
│   └── invitaciones.js
├── public/
│   ├── landing-licitapro.html
│   ├── login-licitapro.html
│   ├── registro-licitapro.html
│   └── plataforma-profesional.html
├── server.js
└── package.json
```

## 🔗 API Endpoints

### Auth
- POST `/api/auth/registro` - Registrar usuario
- POST `/api/auth/login` - Iniciar sesión

### Usuarios
- GET `/api/usuarios` - Listar usuarios
- PUT `/api/usuarios/:id` - Actualizar perfil
- PUT `/api/usuarios/:id/password` - Cambiar contraseña

### Licitaciones
- GET `/api/licitaciones` - Listar
- POST `/api/licitaciones` - Crear
- PUT `/api/licitaciones/:id` - Actualizar
- PUT `/api/licitaciones/:id/cerrar` - Cerrar
- PUT `/api/licitaciones/:id/cancelar` - Cancelar
- PUT `/api/licitaciones/:id/adjudicar` - Adjudicar

### Propuestas
- GET `/api/propuestas` - Listar
- POST `/api/propuestas` - Crear
- PUT `/api/propuestas/:id/aceptar` - Aceptar
- PUT `/api/propuestas/:id/rechazar` - Rechazar

### Mensajes
- GET `/api/mensajes/:licitacionId` - Obtener
- POST `/api/mensajes` - Enviar

### Notificaciones
- GET `/api/notificaciones` - Obtener
- PUT `/api/notificaciones/:id/leer` - Marcar leída

### Órdenes de Compra
- GET `/api/ordenes-compra` - Listar
- POST `/api/ordenes-compra` - Crear
- PUT `/api/ordenes-compra/:id/emitir` - Emitir
- PUT `/api/ordenes-compra/:id/aceptar` - Aceptar

### Calificaciones
- GET `/api/calificaciones` - Listar
- POST `/api/calificaciones` - Crear
- GET `/api/calificaciones/promedio/:usuarioId` - Promedio

### Invitaciones
- GET `/api/invitaciones` - Listar
- POST `/api/invitaciones` - Crear
- POST `/api/invitaciones/multiple` - Crear múltiples
- PUT `/api/invitaciones/:id/aceptar` - Aceptar
- PUT `/api/invitaciones/:id/rechazar` - Rechazar

## 📞 Soporte

Desarrollado para LicitaPro
