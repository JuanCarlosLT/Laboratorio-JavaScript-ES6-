# Laboratorio JavaScript ES6+ – Coderfy

**Guía práctica progresiva para trabajar con el sandbox de JavaScript ES6+**  
**Organización:** Coderfy 
**Nivel:** Principiante a intermedio  
**Enfoque:** Práctica guiada, DOM, eventos, LocalStorage y módulos ES6  
**Entorno:** GitHub Codespaces (VS Code en la nube + Live Server)

---

## Parte 0: Configuración de tu entorno en GitHub Codespaces

Antes de comenzar con los ejercicios de JavaScript, sigue estos pasos para crear tu copia personal del laboratorio y ejecutarlo en la nube sin instalar nada en tu computadora:

### 1. Haz un Fork a tu cuenta personal (Importante)
> **Nota:** Para aprovechar tus **60 horas gratuitas mensuales** de GitHub Codespaces sin errores de permisos en la organización, debes trabajar sobre tu propia copia del repositorio.

1. En la esquina superior derecha de este repositorio (`RoyalMasterDevs`), haz clic en el botón **Fork**.
2. Verifica que en **Owner** aparezca tu usuario personal de GitHub y haz clic en **Create fork**.

### 2. Abre tu entorno en GitHub Codespaces
1. Una vez dentro de **tu fork** (`tu-usuario/Laboratorio-JavaScript-ES6-`), haz clic en el botón verde **<> Code**.
2. Selecciona la pestaña **Codespaces**.
3. Haz clic en **Create codespace on main**.
4. Espera aproximadamente 30–45 segundos mientras GitHub prepara tu VS Code en el navegador e instala automáticamente la extensión **Live Server**.

### 3. Inicia el Sandbox con Live Server
1. En el explorador de archivos de VS Code, verifica que existan `index.html` y `main.js`.
2. Haz clic en el botón **Go Live** en la barra azul inferior derecha de VS Code (o haz clic derecho sobre `index.html` -> *Open with Live Server*).
3. Se abrirá una nueva pestaña en tu navegador con el **Sandbox de Coderfy**. Acomoda tus ventanas para ver el código y el sandbox al mismo tiempo.

### 4. Guarda tus avances y cierra tu Codespace al terminar
* **Para guardar tu progreso en GitHub:** Abre la terminal en Codespaces (`Ctrl + ñ` o `Ctrl + J`) y ejecuta:
  ```bash
  git add .
  git commit -m "Avance laboratorio JS ES6+"
  git push
  ```
* **Al finalizar la sesión:** Ve a [github.com/codespaces](https://github.com/codespaces), haz clic en los tres puntos (`...`) junto a tu Codespace y selecciona **Stop codespace** (o **Delete** si ya guardaste tus cambios con `git push`) para conservar tu cuota gratuita mensual.

---

## Introducción al Sandbox

El sandbox preparado para Coderfy tiene dos áreas principales:

- **DOM & LocalStorage Playground:** panel izquierdo donde se pueden crear, mostrar y manipular elementos HTML.
- **Console Output Stream:** panel derecho que muestra los resultados de `console.log()`, `console.warn()` y `console.error()`.

La idea de este laboratorio es convertir el sandbox en un entorno de práctica progresivo. Cada ejercicio se basa en los conceptos anteriores y prepara el terreno para el siguiente.

> **Recomendación:** No modifiques inicialmente el HTML ni el CSS del sandbox. Los primeros ejercicios se realizan principalmente en `main.js`. Al llegar a módulos ES6, se agregarán archivos y carpetas.

### Ruta de aprendizaje

1. Variables y tipos de datos.
2. Condicionales y operadores.
3. Funciones tradicionales y Arrow Functions.
4. Arrays y métodos ES6.
5. Manipulación del DOM.
6. Eventos y formularios.
7. LocalStorage.
8. Objetos y módulos ES6.
9. Proyecto integrador: Task Manager.

---

## Estructura inicial del proyecto

El archivo `index.html` carga `main.js` como módulo ES6:

```html
<script type="module" src="./main.js"></script>
```

Estructura inicial en tu Codespace:

```text
coderfy-sandbox/
│
├── index.html
└── main.js
```

> **Importante:** Como el HTML carga `main.js` con `type="module"`, siempre debes ejecutar el proyecto mediante **Live Server** y nunca abriendo el archivo directamente con `file://`. El sandbox intercepta `console.log()`, `console.warn()`, `console.error()` y errores no controlados para reflejarlos en el panel derecho.

---

# Nivel 1. Fundamentos de JavaScript

## Ejercicio 1. Mi primer programa

**Nivel:** Principiante  
**Tiempo sugerido:** 5 minutos  
**Objetivo:** Comprender variables, constantes, tipos de datos y template literals.

### Situación
Imagina que estás desarrollando un pequeño sistema de registro de empleados.

### Instrucciones
En `main.js`, crea variables para almacenar:

- `nombre`
- `edad`
- `ciudad`
- `profesion`
- `salario`
- `activo`

Después, imprime toda la información en un solo mensaje utilizando `console.log()` y *template literals*:

```javascript
const mensaje = `Hola ${nombre}`;
```

### Reto adicional
Imprime el tipo de dato de cada variable utilizando `typeof`.

### Preguntas para reflexionar
1. ¿Cuál es la diferencia entre `let` y `const`?
2. ¿Qué sucede si intentas reasignar una variable declarada con `const`?
3. ¿Qué devuelve `typeof` cuando evaluamos un número?

---

## Ejercicio 2. Sistema de validación

**Nivel:** Principiante  
**Tiempo sugerido:** 5 minutos  
**Objetivo:** Trabajar con operadores, comparaciones y condicionales.

### Situación
Imagina que tenemos un sistema que determina si un empleado puede acceder a una capacitación.

### Reglas
- Debe tener al menos 18 años.
- Debe estar activo.
- Debe tener un salario mayor a cero.

### Instrucciones
Crea las variables correspondientes y utiliza `if`, `else if` y `else` para determinar el resultado e imprimirlo en consola.

### Reto adicional
Utiliza los operadores lógicos `&&`, `||` y `!` para combinar o modificar las condiciones en una sola evaluación.

---

# Nivel 2. Funciones y programación funcional

## Ejercicio 3. Function vs Arrow Function

**Nivel:** Intermedio  
**Tiempo sugerido:** 10 minutos  
**Objetivo:** Comprender las diferencias entre ambas formas de declarar funciones.

### Parte A. Calculadora con funciones tradicionales
Primero crea estas funciones tradicionales:

```javascript
function sumar(a, b) {
    // Tu código
}

function restar(a, b) {
    // Tu código
}

function multiplicar(a, b) {
    // Tu código
}
```

### Parte B. Convertir a Arrow Functions
Comenta las funciones anteriores y conviértelas a Arrow Functions:

```javascript
const sumar = (a, b) => {
    // Tu código
};
```

### Parte C. Investigar el comportamiento de `this`
Crea este objeto:

```javascript
const empleado = {
    nombre: "Carlos",

    presentar: function() {
        // Imprime this.nombre
    }
};
```

Después crea una segunda versión del método utilizando una Arrow Function y observa la salida en el panel derecho.

### Preguntas
- ¿Qué sucede con `this.nombre` en cada caso?
- ¿Por qué el resultado es diferente?
- ¿Qué diferencia hay entre una función tradicional y una Arrow Function respecto a `this`?

---

## Ejercicio 4. Manipulación de Arrays

**Nivel:** Intermedio  
**Tiempo sugerido:** 10 minutos  
**Objetivo:** Trabajar con métodos esenciales de JavaScript moderno.

### Datos iniciales
Copia el siguiente inventario en `main.js`:

```javascript
const productos = [
    { nombre: "Laptop", precio: 15000 },
    { nombre: "Mouse", precio: 350 },
    { nombre: "Teclado", precio: 800 },
    { nombre: "Monitor", precio: 4500 },
    { nombre: "Audífonos", precio: 1200 }
];
```

### Instrucciones
1. Utiliza `forEach()` para imprimir todos los productos.
2. Utiliza `map()` para obtener un nuevo arreglo solamente con los nombres.
3. Utiliza `filter()` para obtener los productos con precio mayor a `$1,000`.
4. Utiliza `find()` para encontrar el objeto correspondiente al `"Monitor"`.
5. Utiliza `reduce()` para calcular el valor total del inventario.

### Reto adicional
Calcula el precio promedio de todos los productos utilizando el resultado de `reduce()`.

---

# Nivel 3. DOM y eventos

En esta etapa comenzarás a interactuar con el **panel izquierdo** del sandbox.

## Ejercicio 5. Manipular el DOM

**Nivel:** Intermedio  
**Tiempo sugerido:** 10 minutos  
**Objetivo:** Seleccionar elementos HTML y modificarlos mediante JavaScript.

El sandbox ya contiene estos elementos en `index.html`:

```html
<form id="task-form" class="task-form">
    <input type="text" id="task-input" placeholder="Enter a new task..." required />
    <button type="submit" class="btn-primary">Add</button>
</form>

<ul id="task-list"></ul>
```

### Instrucciones
Selecciona los elementos utilizando `document.querySelector()` y `document.getElementById()`:

1. Selecciona el input (`#task-input`).
2. Selecciona el formulario (`#task-form`).
3. Selecciona la lista (`#task-list`).
4. Imprime cada elemento en consola utilizando `console.log()`.

### Reto adicional
Crea un nuevo elemento `h2` mediante `document.createElement("h2")`, asígnale un texto con `.textContent` y agrégalo al contenedor `app-root`.

---

## Ejercicio 6. Capturar eventos

**Nivel:** Intermedio  
**Tiempo sugerido:** 10 minutos  
**Objetivo:** Utilizar `addEventListener()` y manipular el DOM dinámicamente.

### Comportamiento esperado
1. El usuario escribe una tarea en el input.
2. Presiona el botón **Add**.
3. JavaScript captura el texto ingresado.
4. Se crea un nuevo elemento `<li>` con ese texto.
5. Se agrega a la lista `#task-list` y se limpia el input.

### Pistas
Escucha el evento `submit` del formulario:

```javascript
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Capturar información y crear el <li>
});
```

Para crear y agregar el elemento:

```javascript
const li = document.createElement("li");
li.textContent = "Mi primera tarea";
taskList.appendChild(li);
```

### Reto adicional
Agrega un botón **Eliminar** dentro de cada `<li>` que remueva esa tarea al hacer clic.

### Conceptos que debes dominar
- ¿Por qué utilizamos `event.preventDefault()`?
- ¿Qué diferencia existe entre `textContent` e `innerHTML`?
- ¿Qué hace `appendChild()`?
- ¿Qué sucede cuando utilizamos `addEventListener()`?

---

# Nivel 4. Persistencia de información

## Ejercicio 7. Trabajar con LocalStorage

**Nivel:** Intermedio  
**Tiempo sugerido:** 10 minutos  
**Objetivo:** Almacenar información en el navegador para conservarla después de recargar la página.

### Parte A. Crear un array en memoria
```javascript
let tareas = [];
```

### Parte B. Guardar las tareas
Cuando agregues o elimines una tarea, guarda el arreglo actualizado en `localStorage`:

```javascript
localStorage.setItem("tareas", JSON.stringify(tareas));
```

### Parte C. Recuperar la información al iniciar
Al cargar la página, recupera la información almacenada:

```javascript
const datos = localStorage.getItem("tareas");
```

### Tu misión
1. Recuperar las tareas existentes al cargar el script (si no existen, inicializar con `[]`).
2. Convertirlas nuevamente en un array con `JSON.parse()`.
3. Renderizar las tareas recuperadas en el DOM.
4. Guardar nuevas tareas en `tareas` y sincronizar con `localStorage`.
5. Eliminar tareas del arreglo y actualizar `localStorage`.

### Reto adicional
Agrega un botón para limpiar todas las tareas (`localStorage.removeItem("tareas")`).

---

# Nivel 5. Arquitectura y módulos ES6

## Ejercicio 8. Separar responsabilidades

**Nivel:** Intermedio  
**Tiempo sugerido:** 10 minutos  
**Objetivo:** Organizar una aplicación JavaScript dividiéndola en módulos ES6 reutilizables.

### Estructura requerida
Crea la carpeta `modules/` y los tres archivos indicados:

```text
coderfy-sandbox/
│
├── index.html
├── main.js
│
└── modules/
    ├── calculations.js
    ├── storage.js
    └── tasks.js
```

### 1. Archivo `modules/calculations.js`
Crea y exporta tres funciones:
- `sumar(a, b)`
- `restar(a, b)`
- `multiplicar(a, b)`

### 2. Archivo `modules/storage.js`
Crea y exporta:
- `saveData(key, value)`
- `getData(key)`
- `removeData(key)`

### 3. Archivo `modules/tasks.js`
Crea y exporta:
- `addTask(...)`
- `deleteTask(...)`
- `getTasks()`

### 4. Archivo `main.js`
Importa y prueba las funciones de tus módulos:

```javascript
import { sumar, restar } from "./modules/calculations.js";

console.log(sumar(10, 20));
```

> **Importante:** No necesitas modificar `index.html`. `main.js` sigue siendo el punto de entrada principal.

---

# Nivel 6. Proyecto final

## Ejercicio 9. Construir un Task Manager completo

**Nivel:** Integrador  
**Tiempo sugerido:** 20 minutos  
**Objetivo:** Combinar todos los conocimientos de la sesión en una aplicación funcional y modular.

### Funcionalidades requeridas
- Agregar tareas.
- Mostrar tareas en pantalla.
- Eliminar tareas.
- Marcar tareas como completadas (alternando su estado).
- Guardar tareas en LocalStorage.
- Recuperar tareas automáticamente al recargar la página.

### Estructura de cada objeto tarea
```javascript
{
    id: Date.now(),
    nombre: "Aprender JavaScript",
    completada: false
}
```

### Reglas de negocio
- No permitir tareas vacías (`.trim()`).
- No permitir tareas duplicadas.
- Mostrar en pantalla el contador de **tareas totales**.
- Mostrar en pantalla el contador de **tareas completadas**.
- Mantener toda la información intacta después de recargar el navegador.

### Mapa de conceptos aplicados

| Funcionalidad | Concepto JS |
| :--- | :--- |
| Agregar tarea | DOM y eventos (`submit`) |
| Mostrar tareas | Arrays y `forEach()` |
| Eliminar tarea | `filter()` |
| Marcar como completada | Objetos, `map()` y eventos (`click`) |
| Guardar tareas | `localStorage.setItem()` + `JSON.stringify()` |
| Recuperar tareas | `localStorage.getItem()` + `JSON.parse()` |
| Organizar archivos | Módulos ES6 (`import` / `export`) |

### Organización sugerida
```text
coderfy-sandbox/
│
├── index.html
├── main.js
│
└── modules/
    ├── storage.js
    └── tasks.js
```

---

## Tablero de progreso

Marca cada ejercicio conforme lo vayas completando en tu Codespace:

- [ ] **Paso 0:** Fork creado y Codespace ejecutando Live Server.
- [ ] **Ejercicio 1:** Variables y tipos de datos.
- [ ] **Ejercicio 2:** Condicionales y operadores.
- [ ] **Ejercicio 3:** Function vs Arrow Function.
- [ ] **Ejercicio 4:** Arrays y métodos ES6.
- [ ] **Ejercicio 5:** Manipulación del DOM.
- [ ] **Ejercicio 6:** Eventos y formularios.
- [ ] **Ejercicio 7:** LocalStorage.
- [ ] **Ejercicio 8:** Módulos ES6.
- [ ] **Ejercicio 9:** Task Manager completo.

---

## Referencia rápida de conceptos utilizados

| Concepto | Para qué sirve |
| :--- | :--- |
| `const` | Declarar una variable cuya referencia no se reasignará. |
| `let` | Declarar una variable que puede reasignarse. |
| `typeof` | Consultar el tipo de dato de un valor. |
| Template literals | Insertar expresiones dentro de cadenas con backticks `` ` ``. |
| `if / else` | Ejecutar bloques de código según una condición. |
| `function` | Declarar una función tradicional. |
| Arrow Function | Declarar una función con sintaxis `=>` y `this` léxico. |
| `forEach()` | Ejecutar una función por cada elemento de un array. |
| `map()` | Crear un nuevo array transformando cada elemento. |
| `filter()` | Crear un nuevo array con los elementos que cumplen una condición. |
| `find()` | Obtener el primer elemento que cumple una condición. |
| `reduce()` | Acumular los elementos de un array en un único resultado. |
| `document.querySelector()` | Seleccionar el primer elemento que coincide con un selector CSS. |
| `document.createElement()` | Crear un nodo HTML desde JavaScript. |
| `addEventListener()` | Escuchar eventos en un elemento del DOM. |
| `event.preventDefault()` | Evitar el comportamiento por defecto de un evento (ej. recarga en `submit`). |
| `appendChild()` | Añadir un nodo como hijo de otro nodo. |
| `textContent` | Leer o modificar el texto plano de un nodo de forma segura. |
| `localStorage.setItem()` | Guardar un par clave-valor en LocalStorage. |
| `localStorage.getItem()` | Recuperar un valor de LocalStorage. |
| `localStorage.removeItem()` | Eliminar una clave de LocalStorage. |
| `JSON.stringify()` | Convertir un objeto o array a una cadena JSON. |
| `JSON.parse()` | Convertir una cadena JSON nuevamente a un objeto o array JS. |
| `export` / `import` | Compartir y consumir funciones o variables entre módulos ES6. |

---

## Notas del alumno

Utiliza este espacio (y haz `git commit` de tus notas) para registrar dudas y mejoras:

### Dudas pendientes
- [ ] 

### Errores que logré resolver
- 

### Mejoras opcionales para el Task Manager
- [ ] Editar el texto de una tarea existente.
- [ ] Filtrar tareas por estado (*Todas*, *Pendientes*, *Completadas*).
- [ ] Confirmar antes de eliminar una tarea.
