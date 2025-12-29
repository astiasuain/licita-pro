/* ========================================
   LICITAPRO ADMIN - JAVASCRIPT
   Conectado con MongoDB
   ======================================== */

// Variables globales
let currentAdmin = null;
let configSistema = null; // Configuración cargada desde MongoDB

// API URL
const API_URL = '/api';

// ========== API OBJECT ==========
const API = {
    // ===== ADMINS =====
    async loginAdmin(email, password) {
        try {
            const response = await fetch(`${API_URL}/admins/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.mensaje);
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    async registerAdmin(datos) {
        try {
            const response = await fetch(`${API_URL}/admins/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.mensaje);
            return data;
        } catch (error) {
            throw error;
        }
    },
    
    async getAdmins(filtros = {}) {
        try {
            const params = new URLSearchParams(filtros).toString();
            const response = await fetch(`${API_URL}/admins?${params}`);
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    },
    
    async updateAdmin(id, datos) {
        try {
            const response = await fetch(`${API_URL}/admins/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async aprobarAdmin(id) {
        try {
            const response = await fetch(`${API_URL}/admins/${id}/aprobar`, { method: 'PUT' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async rechazarAdmin(id) {
        try {
            const response = await fetch(`${API_URL}/admins/${id}/rechazar`, { method: 'PUT' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async deleteAdmin(id) {
        try {
            const response = await fetch(`${API_URL}/admins/${id}`, { method: 'DELETE' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async initSuperAdmin() {
        try {
            const response = await fetch(`${API_URL}/admins/init`, { method: 'POST' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // ===== CONFIGURACIÓN =====
    async getConfiguracion() {
        try {
            const response = await fetch(`${API_URL}/configuracion`);
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async updateSettings(settings) {
        try {
            const response = await fetch(`${API_URL}/configuracion/settings`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // Categorías
    async addCategoria(nombre) {
        try {
            const response = await fetch(`${API_URL}/configuracion/categorias`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre })
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async updateCategoria(id, datos) {
        try {
            const response = await fetch(`${API_URL}/configuracion/categorias/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async deleteCategoria(id) {
        try {
            const response = await fetch(`${API_URL}/configuracion/categorias/${id}`, { method: 'DELETE' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // Rubros
    async addRubro(nombre) {
        try {
            const response = await fetch(`${API_URL}/configuracion/rubros`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre })
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async updateRubro(id, datos) {
        try {
            const response = await fetch(`${API_URL}/configuracion/rubros/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async deleteRubro(id) {
        try {
            const response = await fetch(`${API_URL}/configuracion/rubros/${id}`, { method: 'DELETE' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // Formas de Pago
    async addFormaPago(nombre, descripcion) {
        try {
            const response = await fetch(`${API_URL}/configuracion/formas-pago`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, descripcion })
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async updateFormaPago(id, datos) {
        try {
            const response = await fetch(`${API_URL}/configuracion/formas-pago/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async deleteFormaPago(id) {
        try {
            const response = await fetch(`${API_URL}/configuracion/formas-pago/${id}`, { method: 'DELETE' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // Condiciones de Envío
    async addCondicionEnvio(nombre, descripcion) {
        try {
            const response = await fetch(`${API_URL}/configuracion/condiciones-envio`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, descripcion })
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async updateCondicionEnvio(id, datos) {
        try {
            const response = await fetch(`${API_URL}/configuracion/condiciones-envio/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async deleteCondicionEnvio(id) {
        try {
            const response = await fetch(`${API_URL}/configuracion/condiciones-envio/${id}`, { method: 'DELETE' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // Documentos Exigibles
    async addDocumento(nombre, descripcion, obligatorio) {
        try {
            const response = await fetch(`${API_URL}/configuracion/documentos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, descripcion, obligatorio })
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async updateDocumento(id, datos) {
        try {
            const response = await fetch(`${API_URL}/configuracion/documentos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async deleteDocumento(id) {
        try {
            const response = await fetch(`${API_URL}/configuracion/documentos/${id}`, { method: 'DELETE' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // Permisos
    async updatePermiso(id, activo) {
        try {
            const response = await fetch(`${API_URL}/configuracion/permisos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ activo })
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // ===== HISTORIAL =====
    async getHistorial(limit = 100) {
        try {
            const response = await fetch(`${API_URL}/historial-admin?limit=${limit}`);
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    },
    
    async registrarActividad(adminId, admin, accion, detalle) {
        try {
            const response = await fetch(`${API_URL}/historial-admin`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ adminId, admin, accion, detalle })
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // ===== USUARIOS =====
    async getUsuarios(filtros = {}) {
        try {
            const params = new URLSearchParams(filtros).toString();
            const response = await fetch(`${API_URL}/usuarios?${params}`);
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    },
    
    async updateUsuario(id, datos) {
        try {
            const response = await fetch(`${API_URL}/usuarios/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    async deleteUsuario(id) {
        try {
            const response = await fetch(`${API_URL}/usuarios/${id}`, { method: 'DELETE' });
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    },
    
    // ===== LICITACIONES =====
    async getLicitaciones() {
        try {
            const response = await fetch(`${API_URL}/licitaciones`);
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    },
    
    // ===== ÓRDENES DE COMPRA =====
    async getOrdenesCompra() {
        try {
            const response = await fetch(`${API_URL}/ordenes-compra`);
            return await response.json();
        } catch (error) {
            console.error('Error:', error);
            return [];
        }
    }
};

// ========== INICIALIZACIÓN ==========
document.addEventListener('DOMContentLoaded', async function() {
    await initializeData();
    checkAuth();
});

// Inicializar datos por defecto
async function initializeData() {
    // Inicializar super admin si no existe
    await API.initSuperAdmin();
    
    // Cargar configuración del sistema
    configSistema = await API.getConfiguracion();
    
    // Sincronizar con localStorage para compatibilidad con plataforma principal
    if (configSistema) {
        // Mapear IDs para compatibilidad
        const categoriasConId = configSistema.categorias.map(c => ({ ...c, id: c._id }));
        const rubrosConId = configSistema.rubros.map(r => ({ ...r, id: r._id }));
        const formasPagoConId = configSistema.formasPago.map(f => ({ ...f, id: f._id }));
        const condicionesEnvioConId = configSistema.condicionesEnvio.map(c => ({ ...c, id: c._id }));
        const documentosConId = configSistema.documentosExigibles.map(d => ({ ...d, id: d._id }));
        const permisosConId = configSistema.permisos.map(p => ({ ...p, id: p._id }));
        
        localStorage.setItem('categorias', JSON.stringify(categoriasConId));
        localStorage.setItem('rubros', JSON.stringify(rubrosConId));
        localStorage.setItem('formasPago', JSON.stringify(formasPagoConId));
        localStorage.setItem('condicionesEnvio', JSON.stringify(condicionesEnvioConId));
        localStorage.setItem('documentosExigibles', JSON.stringify(documentosConId));
        localStorage.setItem('permisos', JSON.stringify(permisosConId));
        localStorage.setItem('configSettings', JSON.stringify(configSistema.settings));
    }
}
// ========== AUTENTICACIÓN ==========
function checkAuth() {
    const savedAdmin = localStorage.getItem('currentAdmin');
    if (savedAdmin) {
        currentAdmin = JSON.parse(savedAdmin);
        showAdminPanel();
    }
}

async function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showAlert('loginAlert', 'Por favor completa todos los campos', 'error');
        return;
    }
    
    try {
        const admin = await API.loginAdmin(email, password);
        
        currentAdmin = admin;
        localStorage.setItem('currentAdmin', JSON.stringify(admin));
        
        registrarActividad('Inicio de sesión');
        showAdminPanel();
    } catch (error) {
        showAlert('loginAlert', error.message, 'error');
    }
}

async function handleRegister() {
    const nombre = document.getElementById('regNombre').value.trim();
    const apellido = document.getElementById('regApellido').value.trim();
    const cargo = document.getElementById('regCargo').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const passwordConfirm = document.getElementById('regPasswordConfirm').value;
    
    if (!nombre || !apellido || !cargo || !email || !password) {
        showAlert('registerAlert', 'Por favor completa todos los campos', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAlert('registerAlert', 'La contraseña debe tener al menos 6 caracteres', 'error');
        return;
    }
    
    if (password !== passwordConfirm) {
        showAlert('registerAlert', 'Las contraseñas no coinciden', 'error');
        return;
    }
    
    try {
        await API.registerAdmin({ nombre, apellido, cargo, email, password });
        
        showAlert('registerAlert', 'Solicitud enviada. Espera la aprobación de un administrador.', 'success');
        
        // Limpiar formulario
        document.getElementById('regNombre').value = '';
        document.getElementById('regApellido').value = '';
        document.getElementById('regCargo').value = '';
        document.getElementById('regEmail').value = '';
        document.getElementById('regPassword').value = '';
        document.getElementById('regPasswordConfirm').value = '';
    } catch (error) {
        showAlert('registerAlert', error.message, 'error');
    }
}

function handleForgotPassword() {
    const email = document.getElementById('forgotEmail').value.trim();
    
    if (!email) {
        showAlert('forgotAlert', 'Por favor ingresa tu email', 'error');
        return;
    }
    
    showAlert('forgotAlert', 'Si el email existe, recibirás instrucciones para recuperar tu contraseña.', 'success');
}

function handleLogout() {
    registrarActividad('Cierre de sesión');
    currentAdmin = null;
    localStorage.removeItem('currentAdmin');
    document.getElementById('adminPanel').classList.remove('active');
    document.getElementById('loginScreen').style.display = 'flex';
    showLogin();
}

// ========== NAVEGACIÓN LOGIN ==========
function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('forgotForm').style.display = 'none';
    clearAlerts();
}

function showRegister() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'block';
    document.getElementById('forgotForm').style.display = 'none';
    clearAlerts();
}

function showForgotPassword() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
    document.getElementById('forgotForm').style.display = 'block';
    clearAlerts();
}

// ========== PANEL ADMIN ==========
function showAdminPanel() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').classList.add('active');
    
    // Actualizar info del sidebar
    document.getElementById('sidebarAvatar').textContent = currentAdmin.nombre.charAt(0).toUpperCase();
    document.getElementById('sidebarUserName').textContent = `${currentAdmin.nombre} ${currentAdmin.apellido}`;
    document.getElementById('sidebarUserRole').textContent = currentAdmin.rol === 'superadmin' ? 'Super Administrador' : 'Administrador';
    
    // Mostrar/ocultar sección de Super Admin
    const superAdminSection = document.getElementById('superAdminSection');
    if (superAdminSection) {
        superAdminSection.style.display = currentAdmin.rol === 'superadmin' ? 'block' : 'none';
    }
    
    // Cargar datos
    loadDashboard();
}

function showSection(section) {
    // Ocultar todas las secciones
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    
    // Desactivar todos los menu items
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    
    // Mostrar sección seleccionada
    const sectionEl = document.getElementById('section' + section.charAt(0).toUpperCase() + section.slice(1));
    if (sectionEl) {
        sectionEl.classList.add('active');
    }
    
    // Activar menu item
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
    
    // Cargar datos según la sección
    switch(section) {
        case 'dashboard': loadDashboard(); break;
        case 'pendientes': loadPendientes(); break;
        case 'empresas': loadEmpresas(); break;
        case 'proveedores': loadProveedores(); break;
        case 'licitaciones': loadLicitaciones(); break;
        case 'ordenesCompra': loadOrdenesCompra(); break;
        case 'configuraciones': loadConfiguraciones(); break;
        case 'administradores': loadAdministradores(); break;
        case 'historial': loadHistorial(); break;
    }
}

// ========== CARGAR DATOS ==========
async function loadDashboard() {
    // Cargar datos desde API
    const users = await API.getUsuarios();
    const licitaciones = await API.getLicitaciones();
    const ordenesCompra = await API.getOrdenesCompra();
    const historial = await API.getHistorial(10);
    
    const pendientes = users.filter(u => u.estado === 'pendiente').length;
    const empresas = users.filter(u => u.role === 'empresa' && u.estado === 'aprobado').length;
    const proveedores = users.filter(u => u.role === 'proveedor' && u.estado === 'aprobado').length;
    
    document.getElementById('statPendientes').textContent = pendientes;
    document.getElementById('statEmpresas').textContent = empresas;
    document.getElementById('statProveedores').textContent = proveedores;
    document.getElementById('statLicitaciones').textContent = licitaciones.length;
    document.getElementById('statOC').textContent = ordenesCompra.length;
    
    const badgePend = document.getElementById('badgePendientes');
    if (badgePend) badgePend.textContent = pendientes;
    
    // Actividad reciente
    const recentDiv = document.getElementById('recentActivity');
    
    if (recentDiv) {
        if (historial.length === 0) {
            recentDiv.innerHTML = '<div class="empty-state"><p style="color: #718096;">No hay actividad reciente</p></div>';
        } else {
            recentDiv.innerHTML = historial.map(h => `
                <div style="display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #E2E8F0;">
                    <div>
                        <strong style="color: #2D3748;">${h.admin}</strong>
                        <span style="color: #718096;"> - ${h.accion}</span>
                    </div>
                    <span style="color: #A0AEC0; font-size: 12px;">${new Date(h.fecha).toLocaleString()}</span>
                </div>
            `).join('');
        }
    }
}

async function loadPendientes() {
    const users = await API.getUsuarios();
    const pendientes = users.filter(u => u.estado === 'pendiente');
    
    const tbody = document.getElementById('tablaPendientes');
    const empty = document.getElementById('emptyPendientes');
    
    if (!tbody) return;
    
    if (pendientes.length === 0) {
        tbody.innerHTML = '';
        if (empty) empty.style.display = 'block';
        return;
    }
    
    if (empty) empty.style.display = 'none';
    tbody.innerHTML = pendientes.map(u => `
        <tr>
            <td>
                <div class="user-cell">
                    <div class="user-avatar ${u.role}">${(u.name || u.nombre || 'U').charAt(0).toUpperCase()}</div>
                    <div class="user-info">
                        <h4>${u.name || u.nombre}</h4>
                        <p>${u.nombreEmpresa || '-'}</p>
                    </div>
                </div>
            </td>
            <td><span class="status-badge ${u.role === 'empresa' ? 'active' : 'approved'}">${u.role === 'empresa' ? 'Empresa' : 'Proveedor'}</span></td>
            <td>${u.email}</td>
            <td>${new Date(u.fechaRegistro || u.createdAt || Date.now()).toLocaleDateString()}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-view" onclick="verDetalleUsuario('${u._id || u.id}')">Ver</button>
                    <button class="btn btn-sm btn-approve" onclick="aprobarUsuario('${u._id || u.id}')">Aprobar</button>
                    <button class="btn btn-sm btn-reject" onclick="rechazarUsuario('${u._id || u.id}')">Rechazar</button>
                </div>
            </td>
        </tr>
    `).join('');
}

async function loadEmpresas() {
    const users = await API.getUsuarios();
    const licitaciones = await API.getLicitaciones();
    const empresas = users.filter(u => u.role === 'empresa' && u.estado === 'aprobado');
    
    const tbody = document.getElementById('tablaEmpresas');
    if (!tbody) return;
    
    if (empresas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #718096; padding: 40px;">No hay empresas registradas</td></tr>';
        return;
    }
    
    tbody.innerHTML = empresas.map(e => {
        const eId = e._id || e.id;
        const licCount = licitaciones.filter(l => String(l.empresaId) === String(eId)).length;
        return `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar empresa">${(e.nombreEmpresa || e.name || e.nombre || 'E').charAt(0).toUpperCase()}</div>
                        <div class="user-info">
                            <h4>${e.nombreEmpresa || e.name || e.nombre}</h4>
                            <p>${e.name || e.nombre}</p>
                        </div>
                    </div>
                </td>
                <td>${e.cuit || '-'}</td>
                <td>${licCount}</td>
                <td><span class="status-badge ${e.activo !== false ? 'active' : 'inactive'}">${e.activo !== false ? 'Activo' : 'Inactivo'}</span></td>
                <td>${new Date(e.fechaRegistro || e.createdAt || Date.now()).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-view" onclick="verDetalleUsuario('${eId}')">Ver</button>
                        <button class="btn btn-sm btn-outline" onclick="toggleEstadoUsuario('${eId}')">${e.activo !== false ? 'Desactivar' : 'Activar'}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

async function loadProveedores() {
    const users = await API.getUsuarios();
    const propuestas = JSON.parse(localStorage.getItem('propuestas')) || [];
    const proveedores = users.filter(u => u.role === 'proveedor' && u.estado === 'aprobado');
    
    // Cargar rubros en el filtro
    const rubros = JSON.parse(localStorage.getItem('rubros')) || [];
    const filterRubro = document.getElementById('filterRubroProveedor');
    if (filterRubro) {
        filterRubro.innerHTML = '<option value="">Todos</option>' + rubros.map(r => `<option value="${r.nombre}">${r.nombre}</option>`).join('');
    }
    
    const tbody = document.getElementById('tablaProveedores');
    if (!tbody) return;
    
    if (proveedores.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #718096; padding: 40px;">No hay proveedores registrados</td></tr>';
        return;
    }
    
    tbody.innerHTML = proveedores.map(p => {
        const propCount = propuestas.filter(pr => pr.proveedorId === p.id).length;
        const rubrosText = p.rubros ? p.rubros.slice(0, 2).join(', ') + (p.rubros.length > 2 ? '...' : '') : '-';
        return `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar proveedor">${(p.nombreEmpresa || p.name).charAt(0).toUpperCase()}</div>
                        <div class="user-info">
                            <h4>${p.nombreEmpresa || p.name}</h4>
                            <p>${p.name}</p>
                        </div>
                    </div>
                </td>
                <td>${p.cuit || '-'}</td>
                <td>${rubrosText}</td>
                <td>${propCount}</td>
                <td><span class="status-badge ${p.activo !== false ? 'active' : 'inactive'}">${p.activo !== false ? 'Activo' : 'Inactivo'}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-view" onclick="verDetalleUsuario(${p.id})">Ver</button>
                        <button class="btn btn-sm btn-outline" onclick="toggleEstadoUsuario(${p.id})">${p.activo !== false ? 'Desactivar' : 'Activar'}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function loadLicitaciones() {
    const licitaciones = JSON.parse(localStorage.getItem('licitaciones')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Cargar categorías en el filtro
    const categorias = JSON.parse(localStorage.getItem('categorias')) || [];
    const filterCat = document.getElementById('filterCategoriaLicitacion');
    if (filterCat) {
        filterCat.innerHTML = '<option value="">Todas</option>' + categorias.map(c => `<option value="${c.nombre}">${c.nombre}</option>`).join('');
    }
    
    const tbody = document.getElementById('tablaLicitaciones');
    if (!tbody) return;
    
    if (licitaciones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #718096; padding: 40px;">No hay licitaciones</td></tr>';
        return;
    }
    
    tbody.innerHTML = licitaciones.map(l => {
        const empresa = users.find(u => u.id === l.empresaId);
        const estadoClass = l.estado === 'abierta' ? 'approved' : l.estado === 'adjudicada' ? 'active' : l.estado === 'cancelada' ? 'rejected' : 'pending';
        return `
            <tr>
                <td><strong>${l.titulo}</strong></td>
                <td>${empresa?.nombreEmpresa || l.empresaNombre || '-'}</td>
                <td>${l.categoria}</td>
                <td>$${parseFloat(l.presupuesto || 0).toLocaleString()}</td>
                <td><span class="status-badge ${estadoClass}">${l.estado}</span></td>
                <td>${new Date(l.fechaLimite).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-sm btn-view" onclick="verDetalleLicitacion(${l.id})">Ver</button>
                </td>
            </tr>
        `;
    }).join('');
}

function loadOrdenesCompra() {
    const ordenesCompra = JSON.parse(localStorage.getItem('ordenesCompra')) || [];
    const tbody = document.getElementById('tablaOC');
    if (!tbody) return;
    
    if (ordenesCompra.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #718096; padding: 40px;">No hay órdenes de compra</td></tr>';
        return;
    }
    
    tbody.innerHTML = ordenesCompra.map(oc => {
        const estadoClass = oc.estado === 'emitida' ? 'active' : oc.estado === 'confirmada' ? 'approved' : 'pending';
        return `
            <tr>
                <td><strong>${oc.numero || '-'}</strong></td>
                <td>${oc.licitacionTitulo || '-'}</td>
                <td>${oc.empresaNombre || '-'}</td>
                <td>${oc.proveedorNombre || '-'}</td>
                <td>$${(oc.total || 0).toLocaleString()}</td>
                <td><span class="status-badge ${estadoClass}">${oc.estado}</span></td>
                <td>
                    <button class="btn btn-sm btn-view" onclick="verDetalleOC(${oc.id})">Ver</button>
                </td>
            </tr>
        `;
    }).join('');
}

function loadCategorias() {
    const categorias = JSON.parse(localStorage.getItem('categorias')) || [];
    const licitaciones = JSON.parse(localStorage.getItem('licitaciones')) || [];
    
    const tbody = document.getElementById('tablaCategorias');
    if (!tbody) return;
    
    tbody.innerHTML = categorias.map(c => {
        const count = licitaciones.filter(l => l.categoria === c.nombre).length;
        return `
            <tr>
                <td><strong>${c.nombre}</strong></td>
                <td>${count}</td>
                <td><span class="status-badge ${c.activo ? 'active' : 'inactive'}">${c.activo ? 'Activo' : 'Inactivo'}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-outline" onclick="editarCategoria(${c.id})">Editar</button>
                        <button class="btn btn-sm btn-outline" onclick="toggleCategoria(${c.id})">${c.activo ? 'Desactivar' : 'Activar'}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function loadRubros() {
    const rubros = JSON.parse(localStorage.getItem('rubros')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    const tbody = document.getElementById('tablaRubros');
    if (!tbody) return;
    
    tbody.innerHTML = rubros.map(r => {
        const count = users.filter(u => u.role === 'proveedor' && u.rubros && u.rubros.includes(r.nombre)).length;
        return `
            <tr>
                <td><strong>${r.nombre}</strong></td>
                <td>${count}</td>
                <td><span class="status-badge ${r.activo ? 'active' : 'inactive'}">${r.activo ? 'Activo' : 'Inactivo'}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-outline" onclick="editarRubro(${r.id})">Editar</button>
                        <button class="btn btn-sm btn-outline" onclick="toggleRubro(${r.id})">${r.activo ? 'Desactivar' : 'Activar'}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function loadPermisos() {
    const permisos = JSON.parse(localStorage.getItem('permisos')) || [];
    const tbody = document.getElementById('tablaPermisos');
    if (!tbody) return;
    
    tbody.innerHTML = permisos.map(p => `
        <tr>
            <td><strong>${p.nombre}</strong></td>
            <td>${p.descripcion}</td>
            <td><span class="status-badge ${p.aplicaA === 'empresa' ? 'active' : p.aplicaA === 'proveedor' ? 'approved' : 'pending'}">${p.aplicaA}</span></td>
            <td><span class="status-badge ${p.activo ? 'active' : 'inactive'}">${p.activo ? 'Activo' : 'Inactivo'}</span></td>
            <td>
                <button class="btn btn-sm btn-outline" onclick="togglePermiso(${p.id})">${p.activo ? 'Desactivar' : 'Activar'}</button>
            </td>
        </tr>
    `).join('');
}

function loadAdministradores() {
    const admins = JSON.parse(localStorage.getItem('admins')) || [];
    
    // Pendientes
    const pendientes = admins.filter(a => a.estado === 'pendiente');
    const tbodyPend = document.getElementById('tablaAdminsPendientes');
    
    if (tbodyPend) {
        if (pendientes.length === 0) {
            tbodyPend.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #718096; padding: 20px;">No hay solicitudes pendientes</td></tr>';
        } else {
            tbodyPend.innerHTML = pendientes.map(a => `
                <tr>
                    <td><strong>${a.nombre} ${a.apellido}</strong></td>
                    <td>${a.email}</td>
                    <td>${a.cargo}</td>
                    <td>${new Date(a.fechaRegistro).toLocaleDateString()}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="btn btn-sm btn-approve" onclick="aprobarAdmin(${a.id})">Aprobar</button>
                            <button class="btn btn-sm btn-reject" onclick="rechazarAdmin(${a.id})">Rechazar</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    }
    
    // Activos
    const activos = admins.filter(a => a.estado === 'aprobado');
    const tbodyAct = document.getElementById('tablaAdminsActivos');
    
    if (tbodyAct) {
        tbodyAct.innerHTML = activos.map(a => `
            <tr>
                <td><strong>${a.nombre} ${a.apellido}</strong></td>
                <td>${a.email}</td>
                <td>${a.cargo}</td>
                <td><span class="status-badge ${a.rol === 'superadmin' ? 'approved' : 'active'}">${a.rol === 'superadmin' ? 'Super Admin' : 'Admin'}</span></td>
                <td><span class="status-badge active">Activo</span></td>
                <td>
                    ${a.rol !== 'superadmin' && a.id !== currentAdmin.id ? `
                        <button class="btn btn-sm btn-reject" onclick="eliminarAdmin(${a.id})">Eliminar</button>
                    ` : '<span style="color: #A0AEC0; font-size: 12px;">-</span>'}
                </td>
            </tr>
        `).join('');
    }
}

function loadHistorial() {
    const historial = JSON.parse(localStorage.getItem('adminHistorial')) || [];
    const tbody = document.getElementById('tablaHistorial');
    if (!tbody) return;
    
    if (historial.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #718096; padding: 40px;">No hay actividad registrada</td></tr>';
        return;
    }
    
    tbody.innerHTML = historial.slice().reverse().map(h => `
        <tr>
            <td>${new Date(h.fecha).toLocaleString()}</td>
            <td><strong>${h.admin}</strong></td>
            <td>${h.accion}</td>
            <td style="color: #718096;">${h.detalles || '-'}</td>
        </tr>
    `).join('');
}

// ========== ACCIONES DE USUARIOS ==========
async function aprobarUsuario(id) {
    // Actualizar en API
    const result = await API.updateUsuario(id, { estado: 'aprobado', activo: true });
    
    if (result) {
        console.log('✅ Usuario aprobado en MongoDB');
        registrarActividad('Aprobó usuario', `${result.name || result.nombre} (${result.role})`);
    }
    
    loadPendientes();
    loadDashboard();
    alert('Usuario aprobado correctamente');
}

async function rechazarUsuario(id) {
    if (!confirm('¿Estás seguro de rechazar este usuario?')) return;
    
    // Actualizar en API
    const result = await API.updateUsuario(id, { estado: 'rechazado' });
    
    if (result) {
        console.log('✅ Usuario rechazado en MongoDB');
        registrarActividad('Rechazó usuario', result.name || result.nombre);
    }
    
    loadPendientes();
    loadDashboard();
    alert('Usuario rechazado');
}

async function toggleEstadoUsuario(id) {
    // Obtener usuario actual
    let users = await API.getUsuarios();
    
    const user = users.find(u => String(u._id || u.id) === String(id));
    if (!user) return;
    
    const nuevoEstado = !user.activo;
    
    // Actualizar en API
    const result = await API.updateUsuario(id, { activo: nuevoEstado });
    
    if (result) {
        console.log('✅ Estado usuario actualizado en MongoDB');
        registrarActividad(nuevoEstado ? 'Activó usuario' : 'Desactivó usuario', user.name || user.nombre);
    }
    
    loadEmpresas();
    loadProveedores();
}

async function verDetalleUsuario(id) {
    // Cargar desde API
    let users = await API.getUsuarios();
    
    const user = users.find(u => String(u._id || u.id) === String(id));
    
    if (!user) return;
    
    let licitaciones = await API.getLicitaciones();
    
    let propuestas = JSON.parse(localStorage.getItem('propuestas')) || [];
    
    let extraInfo = '';
    const uId = user._id || user.id;
    
    if (user.role === 'empresa') {
        const userLics = licitaciones.filter(l => String(l.empresaId) === String(uId));
        extraInfo = `
            <div class="detail-full">
                <label>Licitaciones Creadas</label>
                <span>${userLics.length}</span>
            </div>
        `;
    } else {
        const userProps = propuestas.filter(p => String(p.proveedorId) === String(uId));
        extraInfo = `
            <div class="detail-item">
                <label>Rubros</label>
                <span>${user.rubros ? user.rubros.join(', ') : '-'}</span>
            </div>
            <div class="detail-item">
                <label>Propuestas Enviadas</label>
                <span>${userProps.length}</span>
            </div>
        `;
    }
    
    const content = document.getElementById('detalleUsuarioContent');
    if (content) {
        content.innerHTML = `
            <div class="detail-grid">
                <div class="detail-item">
                    <label>Nombre</label>
                    <span>${user.name || user.nombre}</span>
                </div>
                <div class="detail-item">
                    <label>Email</label>
                    <span>${user.email}</span>
                </div>
                <div class="detail-item">
                    <label>Empresa</label>
                    <span>${user.nombreEmpresa || '-'}</span>
                </div>
                <div class="detail-item">
                    <label>CUIT</label>
                    <span>${user.cuit || '-'}</span>
                </div>
                <div class="detail-item">
                    <label>Teléfono</label>
                    <span>${user.telefono || '-'}</span>
                </div>
                <div class="detail-item">
                    <label>Tipo</label>
                    <span>${user.role === 'empresa' ? 'Empresa' : 'Proveedor'}</span>
                </div>
                <div class="detail-item">
                    <label>Estado</label>
                    <span>${user.estado}</span>
                </div>
                <div class="detail-item">
                    <label>Fecha Registro</label>
                    <span>${new Date(user.fechaRegistro || Date.now()).toLocaleDateString()}</span>
                </div>
                ${extraInfo}
            </div>
        `;
    }
    
    abrirModal('modalUsuario');
}

// ========== ACCIONES DE ADMINS ==========
function aprobarAdmin(id) {
    const admins = JSON.parse(localStorage.getItem('admins')) || [];
    const index = admins.findIndex(a => a.id === id);
    
    if (index > -1) {
        admins[index].estado = 'aprobado';
        localStorage.setItem('admins', JSON.stringify(admins));
        
        registrarActividad('Aprobó administrador', `${admins[index].nombre} ${admins[index].apellido}`);
        
        loadAdministradores();
        alert('Administrador aprobado correctamente');
    }
}

function rechazarAdmin(id) {
    if (!confirm('¿Estás seguro de rechazar este administrador?')) return;
    
    const admins = JSON.parse(localStorage.getItem('admins')) || [];
    const index = admins.findIndex(a => a.id === id);
    
    if (index > -1) {
        admins[index].estado = 'rechazado';
        localStorage.setItem('admins', JSON.stringify(admins));
        
        registrarActividad('Rechazó administrador', `${admins[index].nombre} ${admins[index].apellido}`);
        
        loadAdministradores();
        alert('Administrador rechazado');
    }
}

function eliminarAdmin(id) {
    if (!confirm('¿Estás seguro de eliminar este administrador?')) return;
    
    const admins = JSON.parse(localStorage.getItem('admins')) || [];
    const admin = admins.find(a => a.id === id);
    const newAdmins = admins.filter(a => a.id !== id);
    
    localStorage.setItem('admins', JSON.stringify(newAdmins));
    
    registrarActividad('Eliminó administrador', admin ? `${admin.nombre} ${admin.apellido}` : '');
    
    loadAdministradores();
    alert('Administrador eliminado');
}

// ========== CATEGORÍAS ==========
function mostrarModalCategoria(id = null) {
    document.getElementById('categoriaEditId').value = id || '';
    document.getElementById('categoriaNombre').value = '';
    document.getElementById('modalCategoriaTitle').textContent = id ? 'Editar Categoría' : 'Agregar Categoría';
    
    if (id && configSistema) {
        const cat = configSistema.categorias.find(c => String(c._id) === String(id));
        if (cat) {
            document.getElementById('categoriaNombre').value = cat.nombre;
        }
    }
    
    abrirModal('modalCategoria');
}

function editarCategoria(id) {
    mostrarModalCategoria(id);
}

async function guardarCategoria() {
    const id = document.getElementById('categoriaEditId').value;
    const nombre = document.getElementById('categoriaNombre').value.trim();
    
    if (!nombre) {
        alert('Por favor ingresa un nombre');
        return;
    }
    
    if (id) {
        // Editar existente
        await API.updateCategoria(id, { nombre });
        registrarActividad('Editó categoría', nombre);
    } else {
        // Crear nueva
        await API.addCategoria(nombre);
        registrarActividad('Creó categoría', nombre);
    }
    
    // Recargar configuración
    configSistema = await API.getConfiguracion();
    
    cerrarModal('modalCategoria');
    loadConfigTags('categorias');
}

async function toggleCategoria(id) {
    const cat = configSistema.categorias.find(c => String(c._id) === String(id));
    if (!cat) return;
    
    const nuevoEstado = !cat.activo;
    await API.updateCategoria(id, { activo: nuevoEstado });
    
    registrarActividad(nuevoEstado ? 'Activó categoría' : 'Desactivó categoría', cat.nombre);
    
    configSistema = await API.getConfiguracion();
    loadCategorias();
}

// ========== RUBROS ==========
function mostrarModalRubro(id = null) {
    document.getElementById('rubroEditId').value = id || '';
    document.getElementById('rubroNombre').value = '';
    document.getElementById('modalRubroTitle').textContent = id ? 'Editar Rubro' : 'Agregar Rubro';
    
    if (id && configSistema) {
        const rubro = configSistema.rubros.find(r => String(r._id) === String(id));
        if (rubro) {
            document.getElementById('rubroNombre').value = rubro.nombre;
        }
    }
    
    abrirModal('modalRubro');
}

function editarRubro(id) {
    mostrarModalRubro(id);
}

async function guardarRubro() {
    const id = document.getElementById('rubroEditId').value;
    const nombre = document.getElementById('rubroNombre').value.trim();
    
    if (!nombre) {
        alert('Por favor ingresa un nombre');
        return;
    }
    
    if (id) {
        await API.updateRubro(id, { nombre });
        registrarActividad('Editó rubro', nombre);
    } else {
        await API.addRubro(nombre);
        registrarActividad('Creó rubro', nombre);
    }
    
    configSistema = await API.getConfiguracion();
    cerrarModal('modalRubro');
    loadConfigTags('rubros');
}

async function toggleRubro(id) {
    const rubro = configSistema.rubros.find(r => String(r._id) === String(id));
    if (!rubro) return;
    
    const nuevoEstado = !rubro.activo;
    await API.updateRubro(id, { activo: nuevoEstado });
    
    registrarActividad(nuevoEstado ? 'Activó rubro' : 'Desactivó rubro', rubro.nombre);
    
    configSistema = await API.getConfiguracion();
    loadRubros();
}

// ========== PERMISOS ==========
async function togglePermiso(id) {
    const permiso = configSistema.permisos.find(p => String(p._id) === String(id));
    if (!permiso) return;
    
    const nuevoEstado = !permiso.activo;
    await API.updatePermiso(id, nuevoEstado);
    
    registrarActividad(nuevoEstado ? 'Activó permiso' : 'Desactivó permiso', permiso.descripcion);
    
    configSistema = await API.getConfiguracion();
    loadPermisos();
}

// ========== FILTROS ==========
function filtrarEmpresas() {
    const search = document.getElementById('searchEmpresas').value.toLowerCase();
    const estado = document.getElementById('filterEstadoEmpresa').value;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    let empresas = users.filter(u => u.role === 'empresa' && u.estado === 'aprobado');
    
    if (search) {
        empresas = empresas.filter(e => 
            (e.nombreEmpresa || '').toLowerCase().includes(search) ||
            e.name.toLowerCase().includes(search) ||
            (e.cuit || '').includes(search)
        );
    }
    
    if (estado) {
        empresas = empresas.filter(e => estado === 'activo' ? e.activo !== false : e.activo === false);
    }
    
    renderEmpresas(empresas);
}

function filtrarProveedores() {
    const search = document.getElementById('searchProveedores').value.toLowerCase();
    const rubro = document.getElementById('filterRubroProveedor').value;
    const estado = document.getElementById('filterEstadoProveedor').value;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    let proveedores = users.filter(u => u.role === 'proveedor' && u.estado === 'aprobado');
    
    if (search) {
        proveedores = proveedores.filter(p => 
            (p.nombreEmpresa || '').toLowerCase().includes(search) ||
            p.name.toLowerCase().includes(search) ||
            (p.cuit || '').includes(search)
        );
    }
    
    if (rubro) {
        proveedores = proveedores.filter(p => p.rubros && p.rubros.includes(rubro));
    }
    
    if (estado) {
        proveedores = proveedores.filter(p => estado === 'activo' ? p.activo !== false : p.activo === false);
    }
    
    renderProveedores(proveedores);
}

function filtrarLicitaciones() {
    const search = document.getElementById('searchLicitaciones').value.toLowerCase();
    const estado = document.getElementById('filterEstadoLicitacion').value;
    const categoria = document.getElementById('filterCategoriaLicitacion').value;
    
    let licitaciones = JSON.parse(localStorage.getItem('licitaciones')) || [];
    
    if (search) {
        licitaciones = licitaciones.filter(l => 
            l.titulo.toLowerCase().includes(search) ||
            (l.empresaNombre || '').toLowerCase().includes(search)
        );
    }
    
    if (estado) {
        licitaciones = licitaciones.filter(l => l.estado === estado);
    }
    
    if (categoria) {
        licitaciones = licitaciones.filter(l => l.categoria === categoria);
    }
    
    renderLicitaciones(licitaciones);
}

// Funciones render para filtros
function renderEmpresas(empresas) {
    const licitaciones = JSON.parse(localStorage.getItem('licitaciones')) || [];
    const tbody = document.getElementById('tablaEmpresas');
    if (!tbody) return;
    
    if (empresas.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #718096; padding: 40px;">No se encontraron empresas</td></tr>';
        return;
    }
    
    tbody.innerHTML = empresas.map(e => {
        const licCount = licitaciones.filter(l => l.empresaId === e.id).length;
        return `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar empresa">${(e.nombreEmpresa || e.name).charAt(0).toUpperCase()}</div>
                        <div class="user-info">
                            <h4>${e.nombreEmpresa || e.name}</h4>
                            <p>${e.name}</p>
                        </div>
                    </div>
                </td>
                <td>${e.cuit || '-'}</td>
                <td>${licCount}</td>
                <td><span class="status-badge ${e.activo !== false ? 'active' : 'inactive'}">${e.activo !== false ? 'Activo' : 'Inactivo'}</span></td>
                <td>${new Date(e.fechaRegistro || Date.now()).toLocaleDateString()}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-view" onclick="verDetalleUsuario(${e.id})">Ver</button>
                        <button class="btn btn-sm btn-outline" onclick="toggleEstadoUsuario(${e.id})">${e.activo !== false ? 'Desactivar' : 'Activar'}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function renderProveedores(proveedores) {
    const propuestas = JSON.parse(localStorage.getItem('propuestas')) || [];
    const tbody = document.getElementById('tablaProveedores');
    if (!tbody) return;
    
    if (proveedores.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #718096; padding: 40px;">No se encontraron proveedores</td></tr>';
        return;
    }
    
    tbody.innerHTML = proveedores.map(p => {
        const propCount = propuestas.filter(pr => pr.proveedorId === p.id).length;
        const rubrosText = p.rubros ? p.rubros.slice(0, 2).join(', ') + (p.rubros.length > 2 ? '...' : '') : '-';
        return `
            <tr>
                <td>
                    <div class="user-cell">
                        <div class="user-avatar proveedor">${(p.nombreEmpresa || p.name).charAt(0).toUpperCase()}</div>
                        <div class="user-info">
                            <h4>${p.nombreEmpresa || p.name}</h4>
                            <p>${p.name}</p>
                        </div>
                    </div>
                </td>
                <td>${p.cuit || '-'}</td>
                <td>${rubrosText}</td>
                <td>${propCount}</td>
                <td><span class="status-badge ${p.activo !== false ? 'active' : 'inactive'}">${p.activo !== false ? 'Activo' : 'Inactivo'}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-view" onclick="verDetalleUsuario(${p.id})">Ver</button>
                        <button class="btn btn-sm btn-outline" onclick="toggleEstadoUsuario(${p.id})">${p.activo !== false ? 'Desactivar' : 'Activar'}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function renderLicitaciones(licitaciones) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const tbody = document.getElementById('tablaLicitaciones');
    if (!tbody) return;
    
    if (licitaciones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: #718096; padding: 40px;">No se encontraron licitaciones</td></tr>';
        return;
    }
    
    tbody.innerHTML = licitaciones.map(l => {
        const empresa = users.find(u => u.id === l.empresaId);
        const estadoClass = l.estado === 'abierta' ? 'approved' : l.estado === 'adjudicada' ? 'active' : l.estado === 'cancelada' ? 'rejected' : 'pending';
        return `
            <tr>
                <td><strong>${l.titulo}</strong></td>
                <td>${empresa?.nombreEmpresa || l.empresaNombre || '-'}</td>
                <td>${l.categoria}</td>
                <td>$${parseFloat(l.presupuesto || 0).toLocaleString()}</td>
                <td><span class="status-badge ${estadoClass}">${l.estado}</span></td>
                <td>${new Date(l.fechaLimite).toLocaleDateString()}</td>
                <td>
                    <button class="btn btn-sm btn-view" onclick="verDetalleLicitacion(${l.id})">Ver</button>
                </td>
            </tr>
        `;
    }).join('');
}

// ========== HELPERS ==========
function showAlert(containerId, message, type) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    }
}

function clearAlerts() {
    const alerts = ['loginAlert', 'registerAlert', 'forgotAlert'];
    alerts.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = '';
    });
}

function abrirModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
}

function cerrarModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('active');
}

async function registrarActividad(accion, detalles = '') {
    const adminNombre = currentAdmin ? `${currentAdmin.nombre} ${currentAdmin.apellido}` : 'Sistema';
    const adminId = currentAdmin ? (currentAdmin._id || currentAdmin.id) : null;
    
    // Guardar en API
    await API.registrarActividad(adminId, adminNombre, accion, detalles);
}

function verDetalleLicitacion(id) {
    alert('Ver detalle de licitación #' + id + ' - Funcionalidad próximamente');
}

function verDetalleOC(id) {
    alert('Ver detalle de OC #' + id + ' - Funcionalidad próximamente');
}

// ========== CONFIGURACIONES UNIFICADAS ==========
function loadConfiguraciones() {
    const configSettings = JSON.parse(localStorage.getItem('configSettings')) || {};
    
    // Cargar estado de switches
    document.getElementById('switchCategorias').checked = configSettings.categorias !== false;
    document.getElementById('switchRubros').checked = configSettings.rubros !== false;
    document.getElementById('switchFormasPago').checked = configSettings.formasPago !== false;
    document.getElementById('switchCondicionesEnvio').checked = configSettings.condicionesEnvio !== false;
    document.getElementById('switchDocumentos').checked = configSettings.documentos !== false;
    document.getElementById('switchPermisos').checked = configSettings.permisos !== false;
    
    // Actualizar estado visual de cards
    updateConfigCardState('categorias');
    updateConfigCardState('rubros');
    updateConfigCardState('formasPago');
    updateConfigCardState('condicionesEnvio');
    updateConfigCardState('documentos');
    updateConfigCardState('permisos');
    
    // Cargar tags de cada sección
    loadConfigTags('categorias');
    loadConfigTags('rubros');
    loadConfigTags('formasPago');
    loadConfigTags('condicionesEnvio');
    loadConfigTags('documentos');
    loadConfigTags('permisos');
}

function updateConfigCardState(section) {
    const configSettings = JSON.parse(localStorage.getItem('configSettings')) || {};
    const card = document.getElementById('config' + section.charAt(0).toUpperCase() + section.slice(1));
    const isEnabled = configSettings[section] !== false;
    
    if (card) {
        if (isEnabled) {
            card.classList.remove('disabled');
        } else {
            card.classList.add('disabled');
            // Cerrar el body si está deshabilitado
            const body = document.getElementById('body' + section.charAt(0).toUpperCase() + section.slice(1));
            if (body) body.classList.remove('open');
        }
    }
}

function toggleConfigSection(section) {
    const configSettings = JSON.parse(localStorage.getItem('configSettings')) || {};
    // Si no está definido, asumimos que está habilitado (true)
    if (configSettings[section] === false) return; // No abrir si está deshabilitado
    
    const sectionKey = section.charAt(0).toUpperCase() + section.slice(1);
    const bodyId = 'body' + sectionKey;
    const body = document.getElementById(bodyId);
    
    console.log('Toggle section:', section, 'Body ID:', bodyId, 'Found:', body); // Debug
    
    if (body) {
        body.classList.toggle('open');
    }
}

function toggleConfigEnabled(section) {
    const configSettings = JSON.parse(localStorage.getItem('configSettings')) || {};
    const switchEl = document.getElementById('switch' + section.charAt(0).toUpperCase() + section.slice(1));
    
    configSettings[section] = switchEl.checked;
    localStorage.setItem('configSettings', JSON.stringify(configSettings));
    
    updateConfigCardState(section);
    registrarActividad(switchEl.checked ? 'Activó sección' : 'Desactivó sección', section);
}

function loadConfigTags(section) {
    let items = [];
    
    // Leer desde configSistema (MongoDB) en lugar de localStorage
    if (configSistema) {
        switch(section) {
            case 'categorias':
                items = configSistema.categorias || [];
                break;
            case 'rubros':
                items = configSistema.rubros || [];
                break;
            case 'formasPago':
                items = configSistema.formasPago || [];
                break;
            case 'condicionesEnvio':
                items = configSistema.condicionesEnvio || [];
                break;
            case 'documentos':
                items = configSistema.documentosExigibles || [];
                break;
            case 'permisos':
                items = configSistema.permisos || [];
                break;
        }
    }
    
    // Mapear _id a id para compatibilidad
    items = items.map(item => ({ ...item, id: item._id || item.id }));
    
    const listContainer = document.getElementById('list' + section.charAt(0).toUpperCase() + section.slice(1));
    const countEl = document.getElementById('count' + section.charAt(0).toUpperCase() + section.slice(1));
    
    if (!listContainer) return;
    
    const activeCount = items.filter(i => i.activo).length;
    if (countEl) {
        countEl.textContent = activeCount + (section === 'rubros' || section === 'documentos' || section === 'permisos' ? ' activos' : ' activas');
    }
    
    if (items.length === 0) {
        listContainer.innerHTML = '<div class="config-empty">No hay elementos configurados</div>';
        return;
    }
    
    // Iconos SVG estilo LicitaPro
    const editIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
    const deleteIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';
    
    listContainer.innerHTML = items.map(item => {
        const itemId = item._id || item.id;
        const obligatorioTag = item.obligatorio ? '<span class="obligatorio">Obligatorio</span>' : '';
        const descripcion = item.descripcion ? `<span style="color: #718096; font-size: 12px; margin-left: 8px;">${item.descripcion}</span>` : '';
        
        return `
            <div class="config-list-item ${item.activo ? '' : 'inactive'}">
                <div class="config-list-item-name">
                    <span>${item.nombre}</span>
                    ${obligatorioTag}
                    ${descripcion}
                </div>
                <div class="config-list-item-actions">
                    ${section !== 'permisos' ? `<button onclick="editConfigItem('${section}', '${itemId}')" title="Editar">${editIcon}</button>` : ''}
                    <button class="delete" onclick="toggleConfigItem('${section}', '${itemId}')" title="${item.activo ? 'Desactivar' : 'Activar'}">
                        ${item.activo ? deleteIcon : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function editConfigItem(section, id) {
    switch(section) {
        case 'categorias': editarCategoria(id); break;
        case 'rubros': editarRubro(id); break;
        case 'formasPago': editarFormaPago(id); break;
        case 'condicionesEnvio': editarCondicionEnvio(id); break;
        case 'documentos': editarDocumento(id); break;
    }
}

async function toggleConfigItem(section, id) {
    switch(section) {
        case 'categorias': await toggleCategoria(id); break;
        case 'rubros': await toggleRubro(id); break;
        case 'formasPago': await toggleFormaPago(id); break;
        case 'condicionesEnvio': await toggleCondicionEnvio(id); break;
        case 'documentos': await toggleDocumento(id); break;
        case 'permisos': await togglePermiso(id); break;
    }
    loadConfigTags(section);
}
function loadFormasPago() {
    const formasPago = JSON.parse(localStorage.getItem('formasPago')) || [];
    const tbody = document.getElementById('tablaFormasPago');
    if (!tbody) return;
    
    if (formasPago.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #718096; padding: 40px;">No hay formas de pago</td></tr>';
        return;
    }
    
    tbody.innerHTML = formasPago.map(fp => `
        <tr>
            <td><strong>${fp.nombre}</strong></td>
            <td>${fp.descripcion || '-'}</td>
            <td><span class="status-badge ${fp.activo ? 'active' : 'inactive'}">${fp.activo ? 'Activo' : 'Inactivo'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-outline" onclick="editarFormaPago(${fp.id})">Editar</button>
                    <button class="btn btn-sm btn-outline" onclick="toggleFormaPago(${fp.id})">${fp.activo ? 'Desactivar' : 'Activar'}</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function mostrarModalFormaPago(id = null) {
    document.getElementById('formaPagoEditId').value = id || '';
    document.getElementById('formaPagoNombre').value = '';
    document.getElementById('formaPagoDescripcion').value = '';
    document.getElementById('modalFormaPagoTitle').textContent = id ? 'Editar Forma de Pago' : 'Agregar Forma de Pago';
    
    if (id && configSistema) {
        const fp = configSistema.formasPago.find(f => String(f._id) === String(id));
        if (fp) {
            document.getElementById('formaPagoNombre').value = fp.nombre;
            document.getElementById('formaPagoDescripcion').value = fp.descripcion || '';
        }
    }
    
    abrirModal('modalFormaPago');
}

function editarFormaPago(id) {
    mostrarModalFormaPago(id);
}

async function guardarFormaPago() {
    const id = document.getElementById('formaPagoEditId').value;
    const nombre = document.getElementById('formaPagoNombre').value.trim();
    const descripcion = document.getElementById('formaPagoDescripcion').value.trim();
    
    if (!nombre) {
        alert('Por favor ingresa un nombre');
        return;
    }
    
    if (id) {
        await API.updateFormaPago(id, { nombre, descripcion });
        registrarActividad('Editó forma de pago', nombre);
    } else {
        await API.addFormaPago(nombre, descripcion);
        registrarActividad('Creó forma de pago', nombre);
    }
    
    configSistema = await API.getConfiguracion();
    cerrarModal('modalFormaPago');
    loadConfigTags('formasPago');
}

async function toggleFormaPago(id) {
    const fp = configSistema.formasPago.find(f => String(f._id) === String(id));
    if (!fp) return;
    
    const nuevoEstado = !fp.activo;
    await API.updateFormaPago(id, { activo: nuevoEstado });
    
    registrarActividad(nuevoEstado ? 'Activó forma de pago' : 'Desactivó forma de pago', fp.nombre);
    
    configSistema = await API.getConfiguracion();
    loadFormasPago();
}

// ========== CONDICIONES DE ENVÍO ==========
function loadCondicionesEnvio() {
    const condiciones = JSON.parse(localStorage.getItem('condicionesEnvio')) || [];
    const tbody = document.getElementById('tablaCondicionesEnvio');
    if (!tbody) return;
    
    if (condiciones.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #718096; padding: 40px;">No hay condiciones de envío</td></tr>';
        return;
    }
    
    tbody.innerHTML = condiciones.map(c => `
        <tr>
            <td><strong>${c.nombre}</strong></td>
            <td>${c.descripcion || '-'}</td>
            <td><span class="status-badge ${c.activo ? 'active' : 'inactive'}">${c.activo ? 'Activo' : 'Inactivo'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-outline" onclick="editarCondicionEnvio(${c.id})">Editar</button>
                    <button class="btn btn-sm btn-outline" onclick="toggleCondicionEnvio(${c.id})">${c.activo ? 'Desactivar' : 'Activar'}</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function mostrarModalCondicionEnvio(id = null) {
    document.getElementById('condicionEnvioEditId').value = id || '';
    document.getElementById('condicionEnvioNombre').value = '';
    document.getElementById('condicionEnvioDescripcion').value = '';
    document.getElementById('modalCondicionEnvioTitle').textContent = id ? 'Editar Condición de Envío' : 'Agregar Condición de Envío';
    
    if (id && configSistema) {
        const c = configSistema.condicionesEnvio.find(x => String(x._id) === String(id));
        if (c) {
            document.getElementById('condicionEnvioNombre').value = c.nombre;
            document.getElementById('condicionEnvioDescripcion').value = c.descripcion || '';
        }
    }
    
    abrirModal('modalCondicionEnvio');
}

function editarCondicionEnvio(id) {
    mostrarModalCondicionEnvio(id);
}

async function guardarCondicionEnvio() {
    const id = document.getElementById('condicionEnvioEditId').value;
    const nombre = document.getElementById('condicionEnvioNombre').value.trim();
    const descripcion = document.getElementById('condicionEnvioDescripcion').value.trim();
    
    if (!nombre) {
        alert('Por favor ingresa un nombre');
        return;
    }
    
    if (id) {
        await API.updateCondicionEnvio(id, { nombre, descripcion });
        registrarActividad('Editó condición de envío', nombre);
    } else {
        await API.addCondicionEnvio(nombre, descripcion);
        registrarActividad('Creó condición de envío', nombre);
    }
    
    configSistema = await API.getConfiguracion();
    cerrarModal('modalCondicionEnvio');
    loadConfigTags('condicionesEnvio');
}

async function toggleCondicionEnvio(id) {
    const ce = configSistema.condicionesEnvio.find(c => String(c._id) === String(id));
    if (!ce) return;
    
    const nuevoEstado = !ce.activo;
    await API.updateCondicionEnvio(id, { activo: nuevoEstado });
    
    registrarActividad(nuevoEstado ? 'Activó condición de envío' : 'Desactivó condición de envío', ce.nombre);
    
    configSistema = await API.getConfiguracion();
    loadCondicionesEnvio();
}

// ========== DOCUMENTOS EXIGIBLES ==========
function loadDocumentos() {
    const documentos = JSON.parse(localStorage.getItem('documentosExigibles')) || [];
    const tbody = document.getElementById('tablaDocumentos');
    if (!tbody) return;
    
    if (documentos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #718096; padding: 40px;">No hay documentos configurados</td></tr>';
        return;
    }
    
    tbody.innerHTML = documentos.map(d => `
        <tr>
            <td><strong>${d.nombre}</strong></td>
            <td>${d.descripcion || '-'}</td>
            <td><span class="status-badge ${d.obligatorio ? 'pending' : 'inactive'}">${d.obligatorio ? 'Obligatorio' : 'Opcional'}</span></td>
            <td><span class="status-badge ${d.activo ? 'active' : 'inactive'}">${d.activo ? 'Activo' : 'Inactivo'}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-outline" onclick="editarDocumento(${d.id})">Editar</button>
                    <button class="btn btn-sm btn-outline" onclick="toggleDocumento(${d.id})">${d.activo ? 'Desactivar' : 'Activar'}</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function mostrarModalDocumento(id = null) {
    document.getElementById('documentoEditId').value = id || '';
    document.getElementById('documentoNombre').value = '';
    document.getElementById('documentoDescripcion').value = '';
    document.getElementById('documentoObligatorio').checked = false;
    document.getElementById('modalDocumentoTitle').textContent = id ? 'Editar Documento' : 'Agregar Documento';
    
    if (id && configSistema) {
        const d = configSistema.documentosExigibles.find(x => String(x._id) === String(id));
        if (d) {
            document.getElementById('documentoNombre').value = d.nombre;
            document.getElementById('documentoDescripcion').value = d.descripcion || '';
            document.getElementById('documentoObligatorio').checked = d.obligatorio;
        }
    }
    
    abrirModal('modalDocumento');
}

function editarDocumento(id) {
    mostrarModalDocumento(id);
}

async function guardarDocumento() {
    const id = document.getElementById('documentoEditId').value;
    const nombre = document.getElementById('documentoNombre').value.trim();
    const descripcion = document.getElementById('documentoDescripcion').value.trim();
    const obligatorio = document.getElementById('documentoObligatorio').checked;
    
    if (!nombre) {
        alert('Por favor ingresa un nombre');
        return;
    }
    
    if (id) {
        await API.updateDocumento(id, { nombre, descripcion, obligatorio });
        registrarActividad('Editó documento', nombre);
    } else {
        await API.addDocumento(nombre, descripcion, obligatorio);
        registrarActividad('Creó documento', nombre);
    }
    
    configSistema = await API.getConfiguracion();
    cerrarModal('modalDocumento');
    loadConfigTags('documentos');
}

async function toggleDocumento(id) {
    const doc = configSistema.documentosExigibles.find(d => String(d._id) === String(id));
    if (!doc) return;
    
    const nuevoEstado = !doc.activo;
    await API.updateDocumento(id, { activo: nuevoEstado });
    
    registrarActividad(nuevoEstado ? 'Activó documento' : 'Desactivó documento', doc.nombre);
    
    configSistema = await API.getConfiguracion();
    loadDocumentos();
}
