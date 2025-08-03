# 💰 Control de Presupuesto Personal

Mi gestor de presupuesto personal para el Módulo 3: Aplicaciones Web con Objetos.

## 📖 Descripción

Sistema simple para controlar ingresos y gastos personales. Mantuve mi código original y agregué funcionalidades para cumplir con los laboratorios del curso.

## 🔗 Enlaces

- **Repositorio:** [Agregar tu enlace de GitHub]
- **Demo en vivo:** [Agregar tu enlace de GitHub Pages]

## ⚡ Instalación

1. Descargar los archivos
2. Abrir `index.html` en el navegador
3. ¡Listo para usar!

## 🎯 Funcionalidades

### Básicas
- ✅ Agregar ingresos y gastos
- ✅ Calcular balance automáticamente
- ✅ Ver historial de movimientos
- ✅ Análisis básico de finanzas

### Historias de Usuario

#### 🛡️ HU1: Validación Avanzada
**Como** usuario, **quiero** que el sistema valide mis entradas **para** evitar errores.

- Validación en tiempo real
- Mensajes de error específicos
- Manejo de excepciones

#### 🔍 HU2: Filtros Dinámicos
**Como** usuario, **quiero** filtrar mis movimientos **para** analizar mejor mis finanzas.

- Filtrar por tipo (ingresos/gastos)
- Buscar por descripción
- Generar reportes

## 🧪 Demostración

Abre la consola del navegador (F12) y ejecuta:

```javascript
// Ver demostración de laboratorios
demoLaboratorios()

// Probar validación
validarDatos('', '', '')

// Probar filtros
obtenerSoloIngresos()
```

## 🔧 Tecnologías

- **HTML5** - Estructura
- **CSS3** - Estilos básicos
- **JavaScript** - Lógica de la aplicación

## 📚 Laboratorios Implementados

| Lab | Concepto | Implementación |
|-----|----------|----------------|
| **Lab 9** | DOM como API de Objetos | Constructor `Movimiento()` + manipulación DOM |
| **Lab 10** | Funciones y Callbacks | `filtrarMovimientos()` con callbacks |
| **Lab 11** | Event Handling | Event listeners en formulario y filtros |
| **Lab 12** | Excepciones | Clase `ErrorValidacion` + try/catch |

## 📁 Estructura del Proyecto

```
mi-presupuesto/
├── index.html          # Interfaz principal
├── app.js              # Lógica de la aplicación
└── README.md           # Este archivo
```

## 💡 Código Principal

### Constructor Original
```javascript
function Movimiento(tipo, nombre, valor) {
    this.tipo = tipo;
    this.nombre = nombre;
    this.valor = valor;
    this.fecha = new Date().toLocaleDateString();
}
```

### Validación con Excepciones
```javascript
class ErrorValidacion extends Error {
    constructor(mensaje) {
        super(mensaje);
    }
}
```

### Filtros con Callbacks
```javascript
function filtrarMovimientos(callback) {
    return presupuesto.filter(callback);
}
```

## 🤝 Autor

**Tu Nombre**  
Estudiante de Programación - Módulo 3

## 📝 Notas

- Mantuve mi código original como base
- Solo agregué lo mínimo necesario para cumplir los laboratorios
- Funciona sin librerías externas
- Compatible con navegadores modernos



