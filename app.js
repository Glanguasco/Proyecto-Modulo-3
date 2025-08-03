function Movimiento(tipo, nombre, valor) {
    this.tipo = tipo;
    this.nombre = nombre;
    this.valor = valor;
    this.fecha = new Date().toLocaleDateString();
}

Movimiento.prototype.esUnIngreso = function() {
    return this.tipo === "ingreso";
};

Movimiento.prototype.esUnGasto = function() {
    return this.tipo === "gasto";
};

let presupuesto = [];

function calcularIngresos() {
    const soloIngresos = presupuesto.filter(movimiento => movimiento.esUnIngreso());
    return soloIngresos.reduce((acc, elmt) => acc + elmt.valor, 0);
}

function calcularGastos() {
    const soloGastos = presupuesto.filter(movimiento => movimiento.esUnGasto());
    return soloGastos.reduce((acc, elmt) => acc + elmt.valor, 0);
}

function calcularBalance() {
    return calcularIngresos() - calcularGastos();
}

// ================================
// 🛡️ HU1: VALIDACIÓN CON EXCEPCIONES 
// ================================

// Clase simple de error personalizada
class ErrorValidacion extends Error {
    constructor(mensaje) {
        super(mensaje);
        this.name = 'ErrorValidacion';
    }
}

// Función de validación con try/catch
function validarDatos(tipo, nombre, valor) {
    try {
        if (!tipo) {
            throw new ErrorValidacion('Debe seleccionar un tipo');
        }
        
        if (!nombre || nombre.length < 3) {
            throw new ErrorValidacion('La descripción debe tener al menos 3 caracteres');
        }
        
        if (!valor || parseFloat(valor) <= 0) {
            throw new ErrorValidacion('El valor debe ser mayor que cero');
        }
        
        if (parseFloat(valor) > 50000) {
            throw new ErrorValidacion('El valor no puede ser mayor a $50,000');
        }
        
        return { valido: true };
        
    } catch (error) {
        return { valido: false, mensaje: error.message };
    }
}

// ================================
// 🔍 HU2: FILTROS DINÁMICOS 
// ================================

// Función que usa callback para filtrar
function filtrarMovimientos(callback) {
    return presupuesto.filter(callback);
}

// Funciones específicas usando el callback
function obtenerSoloIngresos() {
    return filtrarMovimientos(movimiento => movimiento.esUnIngreso());
}

function obtenerSoloGastos() {
    return filtrarMovimientos(movimiento => movimiento.esUnGasto());
}

function buscarPorTexto(texto) {
    return filtrarMovimientos(movimiento => 
        movimiento.nombre.toLowerCase().includes(texto.toLowerCase())
    );
}

function analizarMovimientos() {
    if (presupuesto.length === 0) {
        return "No hay movimientos para analizar";
    }

    const valores = presupuesto.map(movimiento => movimiento.valor);
    const mayorValor = Math.max(...valores);
    const menorValor = Math.min(...valores);
    
    const totalIngresos = presupuesto.filter(m => m.esUnIngreso()).length;
    const totalGastos = presupuesto.filter(m => m.esUnGasto()).length;
    
    const promedioIngresos = totalIngresos > 0 ? calcularIngresos() / totalIngresos : 0;
    const promedioGastos = totalGastos > 0 ? calcularGastos() / totalGastos : 0;

    return `
        <strong>Total movimientos:</strong> ${presupuesto.length} | 
        <strong>Mayor valor:</strong> $${mayorValor} | 
        <strong>Menor valor:</strong> $${menorValor} | 
        <strong>Promedio ingresos:</strong> $${Math.round(promedioIngresos)} | 
        <strong>Promedio gastos:</strong> $${Math.round(promedioGastos)}
    `;
}

function agregarMovimiento(tipo, nombre, valor) {
    // HU1: Usar validación con excepciones
    const validacion = validarDatos(tipo, nombre, valor);
    
    if (!validacion.valido) {
        mostrarMensaje(validacion.mensaje, 'error');
        return;
    }
    
    const movimiento = new Movimiento(tipo, nombre, parseFloat(valor));
    presupuesto.push(movimiento);
    
    actualizarInterfaz();
    mostrarMensaje('Movimiento agregado correctamente', 'exito');
}

function actualizarInterfaz() {
    document.getElementById('totalIngresos').textContent = `$${calcularIngresos()}`;
    document.getElementById('totalGastos').textContent = `$${calcularGastos()}`;
    document.getElementById('balance').textContent = `$${calcularBalance()}`;
    
    const analisis = analizarMovimientos();
    document.getElementById('analisis').innerHTML = analisis;
    
    mostrarMovimientos();
}

function mostrarMovimientos(lista = presupuesto) {
    const contenedor = document.getElementById('movimientos');
    
    if (lista.length === 0) {
        contenedor.innerHTML = 'No hay movimientos que mostrar';
        return;
    }
    
    contenedor.innerHTML = lista.map(m => 
        `<div class="${m.tipo}">${m.nombre}: $${m.valor} (${m.fecha})</div>`
    ).join('');
}

// Función para mostrar mensajes (HU1)
function mostrarMensaje(mensaje, tipo) {
    const contenedor = document.getElementById('mensajes');
    contenedor.innerHTML = `<div class="mensaje ${tipo}">${mensaje}</div>`;
    
    // Limpiar mensaje después de 3 segundos
    setTimeout(() => {
        contenedor.innerHTML = '';
    }, 3000);
}

// ================================
// 🔍 FUNCIONES PARA FILTROS (HU2)
// ================================

function aplicarFiltros() {
    const tipoFiltro = document.getElementById('filtroTipo').value;
    const textoBusqueda = document.getElementById('filtroBusqueda').value;
    
    let movimientosFiltrados = presupuesto;
    
    // Filtrar por tipo usando callbacks
    if (tipoFiltro === 'ingreso') {
        movimientosFiltrados = obtenerSoloIngresos();
    } else if (tipoFiltro === 'gasto') {
        movimientosFiltrados = obtenerSoloGastos();
    }
    
    // Filtrar por texto
    if (textoBusqueda) {
        movimientosFiltrados = movimientosFiltrados.filter(movimiento => 
            movimiento.nombre.toLowerCase().includes(textoBusqueda.toLowerCase())
        );
    }
    
    mostrarMovimientos(movimientosFiltrados);
}

function limpiarFiltros() {
    document.getElementById('filtroTipo').value = 'todos';
    document.getElementById('filtroBusqueda').value = '';
    mostrarMovimientos();
    mostrarMensaje('Filtros limpiados', 'exito');
}

function mostrarReporte() {
    const reporte = `
REPORTE FINANCIERO
==================
Total Ingresos: $${calcularIngresos()}
Total Gastos: $${calcularGastos()}
Balance: $${calcularBalance()}
Cantidad de movimientos: ${presupuesto.length}
Cantidad de ingresos: ${obtenerSoloIngresos().length}
Cantidad de gastos: ${obtenerSoloGastos().length}
    `;
    
    console.log(reporte);
    mostrarMensaje('Reporte generado. Revisa la consola (F12)', 'exito');
}


document.addEventListener('DOMContentLoaded', function() {
    // Event listener principal del formulario
    document.getElementById('form').addEventListener('submit', function(e) {
        e.preventDefault();
        const tipo = document.getElementById('tipo').value;
        const nombre = document.getElementById('nombre').value;
        const valor = document.getElementById('valor').value;
        
        if (tipo && nombre && valor) {
            agregarMovimiento(tipo, nombre, valor);
            this.reset();
        }
    });
    
    // Event listeners para filtros (HU2)
    document.getElementById('filtroTipo').addEventListener('change', aplicarFiltros);
    document.getElementById('filtroBusqueda').addEventListener('input', aplicarFiltros);
    
    actualizarInterfaz();
});

// ================================
// 📝 FUNCIONES DE DEMOSTRACIÓN
// ================================

// Función simple para demostrar los laboratorios
function demoLaboratorios() {
    console.log('=== DEMOSTRACIÓN LABORATORIOS ===');
    console.log('Lab 9 - DOM: Constructor Movimiento + manipulación DOM');
    console.log('Lab 10 - Callbacks: filtrarMovimientos() con callbacks');
    console.log('Lab 11 - Eventos: addEventListener en formulario y filtros');
    console.log('Lab 12 - Excepciones: ErrorValidacion + try/catch');
    console.log('HU1 - Validación:', validarDatos('', '', ''));
    console.log('HU2 - Filtros: obtenerSoloIngresos() y buscarPorTexto()');
}