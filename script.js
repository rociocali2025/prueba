// ==================================================
// CONSTANTES Y CONFIGURACIÓN
// ==================================================
const NOTIFICATION_SOUND = 'notification.mp3';

// ==================================================
// FUNCIONES DE DEBUG
// ==================================================
function debugUsuarios() {
    console.log("=== DEBUG USUARIOS ===");
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    console.log("Usuarios en sistema:", usuarios);
    
    const recicladores = JSON.parse(localStorage.getItem('recicladores')) || [];
    console.log("Recicladores en sistema:", recicladores);
    
    const solicitudes = JSON.parse(localStorage.getItem('solicitudes')) || [];
    console.log("Solicitudes en sistema:", solicitudes);
}

// ==================================================
// FUNCIONES DE NAVEGACIÓN
// ==================================================
function ocultarTodasPantallas() {
    document.querySelectorAll('.pantalla').forEach(pantalla => {
        pantalla.classList.add('oculto');
    });
}

function mostrarInicio() {
    ocultarTodasPantallas();
    document.getElementById('pantalla-inicio').classList.remove('oculto');
}

function mostrarRegistroUsuario() {
    ocultarTodasPantallas();
    document.getElementById('pantalla-registro-usuario').classList.remove('oculto');
}

function mostrarLoginUsuario() {
    ocultarTodasPantallas();
    document.getElementById('pantalla-login-usuario').classList.remove('oculto');
}

function mostrarRegistroReciclador() {
    ocultarTodasPantallas();
    document.getElementById('pantalla-registro-reciclador').classList.remove('oculto');
}

function mostrarLoginReciclador() {
    ocultarTodasPantallas();
    document.getElementById('pantalla-login-reciclador').classList.remove('oculto');
}

function mostrarSolicitudRecoleccion() {
    ocultarTodasPantallas();
    document.getElementById('pantalla-registro').classList.remove('oculto');
    cargarRecicladoresEnSelect();
}

async function crearSolicitud(solicitud){

    console.log("ingresa a la funcion de crear: ", solicitud)
    const API_URL = "http://localhost:3000/api/solicitudes"; // Cambiar a la URL real del backend

     const response = await fetch(API_URL, {
                method:   'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(solicitud),
            });

            const result = await response.json();

            console.log("respuesta recibida del api: ", result)
            alert('¡Solicitud enviada! Un reciclador será notificado.', result.message);
    
}

function mostrarConfirmacion() {
    ocultarTodasPantallas();
    document.getElementById('pantalla-confirmacion').classList.remove('oculto');
}

// ==================================================
// CARGAR RECICLADORES DINÁMICAMENTE
// ==================================================
function cargarRecicladoresEnSelect() {
    const selectReciclador = document.getElementById('recicladorSolicitud');
    const recicladores = JSON.parse(localStorage.getItem('recicladores')) || [];
    
    const primerOption = selectReciclador.options[0];
    selectReciclador.innerHTML = '';
    selectReciclador.appendChild(primerOption);
    
    if (recicladores.length > 0) {
        recicladores.forEach(reciclador => {
            const option = document.createElement('option');
            option.value = reciclador.telefono;
            option.textContent = `${reciclador.nombre} - Zona ${reciclador.zona.toUpperCase()}`;
            selectReciclador.appendChild(option);
        });
        selectReciclador.options[0].textContent = '-- Elige un reciclador --';
    } else {
        selectReciclador.options[0].textContent = '-- No hay recicladores disponibles --';
    }
}

// ==================================================
// FUNCIONES DE REGISTRO
// ==================================================
function registrarUsuario() {
    const nombre = document.getElementById('nombreUsuarioRegistro').value.trim();
    const telefono = document.getElementById('telefonoUsuarioRegistro').value.trim();
    const direccion = document.getElementById('direccionUsuarioRegistro').value.trim();
    const zona = document.getElementById('zonaUsuarioRegistro').value;
    const password = document.getElementById('passwordUsuarioRegistro').value;

    if (!nombre || !telefono || !direccion || !zona || !password) {
        alert('Por favor completa todos los campos');
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuarioExistente = usuarios.find(u => u.telefono === telefono);
    
    if (usuarioExistente) {
        alert('Ya existe un usuario registrado con este número de teléfono');
        return;
    }

    const usuario = { 
        nombre, 
        telefono, 
        direccion, 
        zona, 
        password, 
        tipo: 'usuario',
        fechaRegistro: new Date().toISOString()
    };
    
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    alert('¡Usuario registrado con éxito!');
    mostrarLoginUsuario();
}

function registrarReciclador() {
    const nombre = document.getElementById('nombreRecicladorRegistro').value.trim();
    const telefono = document.getElementById('telefonoRecicladorRegistro').value.trim();
    const zona = document.getElementById('zonaRecicladorRegistro').value;
    const password = document.getElementById('passwordRecicladorRegistro').value;

    if (!nombre || !telefono || !zona || !password) {
        alert('Por favor completa todos los campos');
        return;
    }

    const recicladores = JSON.parse(localStorage.getItem('recicladores')) || [];
    const recicladorExistente = recicladores.find(r => r.telefono === telefono);
    
    if (recicladorExistente) {
        alert('Ya existe un reciclador registrado con este número de teléfono');
        return;
    }

    const reciclador = { 
        nombre, 
        telefono, 
        zona, 
        password, 
        tipo: 'reciclador',
        fechaRegistro: new Date().toISOString(),
        estado: 'activo'
    };
    
    recicladores.push(reciclador);
    localStorage.setItem('recicladores', JSON.stringify(recicladores));

    alert('¡Reciclador registrado con éxito!');
    mostrarLoginReciclador();
}

// ==================================================
// FUNCIONES DE LOGIN - ¡TODAS CORREGIDAS!
// ==================================================
function loginUsuario() {
    const telefono = document.getElementById('telefonoUsuarioLogin').value.trim();
    const password = document.getElementById('passwordUsuarioLogin').value;

    console.log("=== DEBUG USUARIO ===");
    console.log("Teléfono ingresado:", telefono);
    console.log("Contraseña ingresada:", password);
    
    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    console.log("Usuarios registrados:", usuarios);

    // Búsqueda simple y directa - SIN COMPLICACIONES
    let usuarioValido = null;
    
    for (let i = 0; i < usuarios.length; i++) {
        const u = usuarios[i];
        console.log("Comparando:", u.telefono, "==", telefono, "&&", u.password, "==", password);
        
        if (u.telefono === telefono && u.password === password) {
            usuarioValido = u;
            break;
        }
    }

    if (usuarioValido) {
        alert('¡Login exitoso! Bienvenido/a ' + usuarioValido.nombre);
        sessionStorage.setItem('usuarioActual', JSON.stringify(usuarioValido));
        mostrarSolicitudRecoleccion();
    } else {
        alert('Teléfono o contraseña incorrectos');
        console.log("❌ Usuario NO encontrado");
    }
}

function loginReciclador() {
    const telefono = document.getElementById('telefonoRecicladorLogin').value.trim();
    const password = document.getElementById('passwordRecicladorLogin').value;

    console.log("=== DEBUG RECICLADOR ===");
    console.log("Teléfono ingresado:", telefono);
    console.log("Contraseña ingresada:", password);
    
    const recicladores = JSON.parse(localStorage.getItem('recicladores')) || [];
    console.log("Recicladores registrados:", recicladores);

    // Búsqueda simple y directa - SIN COMPLICACIONES
    let recicladorValido = null;
    
    for (let i = 0; i < recicladores.length; i++) {
        const r = recicladores[i];
        console.log("Comparando:", r.telefono, "==", telefono, "&&", r.password, "==", password);
        
        if (r.telefono === telefono && r.password === password) {
            recicladorValido = r;
            break;
        }
    }

    if (recicladorValido) {
        alert('¡Login exitoso! Bienvenido/a ' + recicladorValido.nombre);
        sessionStorage.setItem('recicladorActual', JSON.stringify(recicladorValido));
        mostrarDashboardReciclador(recicladorValido.zona);
    } else {
        alert('Teléfono o contraseña incorrectos');
        console.log("❌ Reciclador NO encontrado");
    }
}

// ==================================================
// SOLICITUD DE RECOGIDA
// ==================================================
function solicitarRecogida() {
    const nombre = document.getElementById('nombreSolicitud').value.trim();
    const direccion = document.getElementById('direccionSolicitud').value.trim();
    const telefono = document.getElementById('telefonoSolicitud').value.trim();
    const zona = document.getElementById('zonaSolicitud').value;
    const fecha = document.getElementById('fechaSolicitud').value;
    const recicladorSeleccionado = document.getElementById('recicladorSolicitud').value;

    if (!nombre || !direccion || !telefono || !zona || !fecha || !recicladorSeleccionado) {
        alert('Por favor completa todos los campos');
        return;
    }

    const recicladores = JSON.parse(localStorage.getItem('recicladores')) || [];
    const reciclador = recicladores.find(r => r.telefono === recicladorSeleccionado);

    if (!reciclador) {
        alert('Error: Reciclador no encontrado');
        return;
    }

    const solicitud = { 
        id: Date.now().toString(),
        nombre, 
        direccion, 
        telefono, 
        zona, 
        fecha, 
        reciclador: reciclador.nombre,
        recicladorTelefono: reciclador.telefono,
        estado: 'pendiente',
        fechaSolicitud: new Date().toISOString()
    };
    
    // let solicitudes = JSON.parse(localStorage.getItem('solicitudes')) || [];
    // solicitudes.push(solicitud);
    // localStorage.setItem('solicitudes', JSON.stringify(solicitudes));

    //llamar el api de creación de solicitudes

    console.log("inicio de la solicitud", solicitud)
    crearSolicitud(solicitud);


    mostrarConfirmacion();
}

// ==================================================
// DASHBOARD RECICLADOR
// ==================================================
function mostrarDashboardReciclador(zonaReciclador) {
    ocultarTodasPantallas();
    
    const recicladorActual = JSON.parse(sessionStorage.getItem('recicladorActual'));
    const solicitudes = JSON.parse(localStorage.getItem('solicitudes')) || [];
    
    const solicitudesZona = solicitudes.filter(s => 
        s.zona === zonaReciclador && 
        s.recicladorTelefono === recicladorActual.telefono
    );
    
    let htmlSolicitudes = '';
    
    if (solicitudesZona.length > 0) {
        solicitudesZona.forEach((sol, index) => {
            htmlSolicitudes += `
                <div class="solicitud-item">
                    <h3>📋 Solicitud #${index + 1}</h3>
                    <p><strong>Usuario:</strong> ${sol.nombre}</p>
                    <p><strong>Dirección:</strong> ${sol.direccion}</p>
                    <p><strong>Teléfono:</strong> ${sol.telefono}</p>
                    <p><strong>Fecha recogida:</strong> ${sol.fecha}</p>
                    <p><strong>Estado:</strong> <span class="estado-${sol.estado}">${sol.estado.toUpperCase()}</span></p>
                    <button class="btn-aceptar" onclick="aceptarSolicitud('${sol.id}')">✅ Aceptar Solicitud</button>
                </div>
            `;
        });
    } else {
        htmlSolicitudes = '<p>No hay solicitudes en tu zona actualmente.</p>';
    }
    
    const dashboardHTML = `
        <h2>🗺️ Dashboard - Zona ${zonaReciclador.toUpperCase()}</h2>
        <div class="estadisticas">
            <p><strong>${solicitudesZona.length}</strong> solicitudes en tu zona</p>
        </div>
        <div class="lista-solicitudes">
            <h3>📬 Solicitudes de Recolección</h3>
            ${htmlSolicitudes}
        </div>
        <button class="btn-verde" onclick="mostrarInicio()">Volver al Inicio</button>
    `;
    
    let dashboardContainer = document.getElementById('pantalla-dashboard-reciclador');
    if (!dashboardContainer) {
        dashboardContainer = document.createElement('div');
        dashboardContainer.id = 'pantalla-dashboard-reciclador';
        dashboardContainer.className = 'pantalla';
        document.body.appendChild(dashboardContainer);
    }
    
    dashboardContainer.innerHTML = dashboardHTML;
    dashboardContainer.classList.remove('oculto');
}

function aceptarSolicitud(idSolicitud) {
    let solicitudes = JSON.parse(localStorage.getItem('solicitudes')) || [];
    const solicitudIndex = solicitudes.findIndex(s => s.id === idSolicitud);
    
    if (solicitudIndex !== -1) {
        solicitudes[solicitudIndex].estado = 'aceptada';
        solicitudes[solicitudIndex].fechaAceptacion = new Date().toISOString();
        localStorage.setItem('solicitudes', JSON.stringify(solicitudes));
        
        alert('¡Solicitud aceptada! El usuario será notificado.');
        const recicladorActual = JSON.parse(sessionStorage.getItem('recicladorActual'));
        mostrarDashboardReciclador(recicladorActual.zona);
    }
}

// ==================================================
// FUNCIÓN DE SONIDO
// ==================================================
function playSound() {
    try {
        const context = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = context.createOscillator();
        const gainNode = context.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(context.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.value = 800;
        gainNode.gain.value = 0.3;
        
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.00001, context.currentTime + 1);
        
        setTimeout(() => {
            oscillator.stop();
            alert('🔔 Notificación de recolección activada');
        }, 1000);
        
    } catch (error) {
        alert('🔔 Notificación de recolección activada');
    }
}

// ==================================================
// CONEXIÓN DE BOTONES
// ==================================================
function conectarBotones() {
    // Pantalla de INICIO
    document.getElementById('btnUsuario').onclick = mostrarRegistroUsuario;
    document.getElementById('btnReciclador').onclick = mostrarRegistroReciclador;
    document.getElementById('linkLoginUsuario').onclick = mostrarLoginUsuario;
    document.getElementById('linkLoginReciclador').onclick = mostrarLoginReciclador;

    // Pantalla REGISTRO USUARIO
    document.getElementById('btnRegistrarUsuario').onclick = registrarUsuario;
    document.getElementById('linkLoginDesdeRegistroUsuario').onclick = mostrarLoginUsuario;
    document.getElementById('btnVolverInicio1').onclick = mostrarInicio;

    // Pantalla LOGIN USUARIO
    document.getElementById('btnLoginUsuario').onclick = loginUsuario;
    document.getElementById('linkRegistroDesdeLoginUsuario').onclick = mostrarRegistroUsuario;
    document.getElementById('btnVolverInicio2').onclick = mostrarInicio;

    // Pantalla REGISTRO RECICLADOR
    document.getElementById('btnRegistrarReciclador').onclick = registrarReciclador;
    document.getElementById('linkLoginDesdeRegistroReciclador').onclick = mostrarLoginReciclador;
    document.getElementById('btnVolverInicio3').onclick = mostrarInicio;

    // Pantalla LOGIN RECICLADOR
    document.getElementById('btnLoginReciclador').onclick = loginReciclador;
    document.getElementById('linkRegistroDesdeLoginReciclador').onclick = mostrarRegistroReciclador;
    document.getElementById('btnVolverInicio4').onclick = mostrarInicio;

    // Pantalla SOLICITUD
    document.getElementById('btnSolicitarRecogida').onclick = solicitarRecogida;
    document.getElementById('btnVolverInicio5').onclick = mostrarInicio;

    // Pantalla CONFIRMACIÓN
    document.getElementById('btnSonido').onclick = playSound;
    document.getElementById('btnVolverInicio6').onclick = mostrarInicio;
}

// ==================================================
// INICIALIZACIÓN
// ==================================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Aplicación Recylin cargada correctamente');
    sessionStorage.removeItem('usuarioActual');
    sessionStorage.removeItem('recicladorActual');
    conectarBotones();
});