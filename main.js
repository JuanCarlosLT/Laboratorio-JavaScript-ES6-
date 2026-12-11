// Laboratorio JavaScript ES6+ - Coderfy
import { sumar, restar, multiplicar } from "./modules/calculations.js";
import { saveData, getData, removeData } from "./modules/storage.js";
import { addTask, deleteTask, getTasks } from "./modules/tasks.js";
console.log("Sandbox de Coderfy listo. Comienza con el Ejercicio 1.");

const nombre = "Marco"
const edad = "28"
const ciudad = "Qro"
const profesion = "Developer"
const salario = "5"
const activo = true

//Ejercicio 1
console.log(`Hola ${nombre}, tienes ${edad} años, vives en ${ciudad} , tu profesion es ${profesion} con un salario de $${salario} pesos mexicanos y tu estado es ${activo}`)
console.log(`Nombre de tipo ${typeof nombre}, Edad de tipo ${typeof edad}, Ciudad de tipo ${typeof ciudad} , Profecion de tipo ${typeof profesion}, Salario de tipo ${typeof salario} y Activo de tipo ${typeof activo}`)

//Ejercicio 2
const numberSalario = Number(salario);
if (edad >= "18" && activo === true && numberSalario > 0) {
  console.log(`El empleado ${nombre} puede entrar a la capacitación`);
} else {
  console.log(`El empleado ${nombre} no tiene permisos`)
}

//Ejercicio 3

//Parte A
// function sumar(a, b) {
//   return a + b;
// }

// function restar(a, b) {
//   if (a > b) {
//     return a - b;
//   } else {
//     return `No Se puede restar`
//   }
// }

// function multiplicar(a, b) {
//   return a * b;
// }

//Parte B
const sumarM = (a, b) => {
  return a + b;
}

const restarM = (a, b) => {
  if (a > b) {
    return a - b;
  } else {
    return `No Se puede restar`
  }
}

const multiplicarM = (a, b) => {
  return a * b;
}

console.log(sumarM(5, 8));
console.log(restarM(10, 9));
console.log(multiplicarM(6, 5));

//Parte C
// const empleado = {
//   nombre: "Carlos",

//   presentar: function () {
//     this.nombre;
//   }
// };

const empleado = () => {
  nombre: "Carlos",

    presentar = () => {
      this.nombre;
    }
};

console.log(empleado);

//Ejercicio 4

const productos = [
  { nombre: "Laptop", precio: 15000 },
  { nombre: "Mouse", precio: 350 },
  { nombre: "Teclado", precio: 800 },
  { nombre: "Monitor", precio: 4500 },
  { nombre: "Audífonos", precio: 1200 }
];

productos.forEach(element => {
  console.log(`Nombre: ${element.nombre} y precio: ${element.precio}`)
});

const nombresProductos = productos.map((producto) => producto.nombre);
console.log('Array de productos con la clave nombre: ', nombresProductos);

const listaProductos = productos.filter((producto) => producto.precio > 1000);
console.log('Productos con precio mayor a $1000: ', listaProductos);

const busquedaProducto = productos.find((productos) => productos.nombre === "Monitor");
console.log('Busqueda del producto "Monitor": ', busquedaProducto);

const valorInventrio = productos.reduce((acc, productos) => acc + productos.precio, 0);
console.log('Valor inventario: ', valorInventrio);

//Ejercicio 5
const input1 = document.querySelector("#task-input");
console.log('input1: ', input1);

const input2 = document.getElementById("task-input");
console.log('input2: ', input2);

const formulario1 = document.querySelector("#task-form");
console.log('formulario1: ', formulario1);

const formulario2 = document.getElementById("task-form");
console.log('formulario2: ', formulario2);

const lista1 = document.querySelector("#task-list");
console.log('lista1: ', lista1);

const lista2 = document.getElementById("task-list");
console.log('lista2: ', lista2);

const appRoot = document.getElementById("app-root");
const titulo = document.createElement("h2");
titulo.textContent = "Hola desde JavaScript creando un elemento";
appRoot.appendChild(titulo);

//Ejercicio 6 y 7
const cargarTareas = () => {
  try {
    const raw = localStorage.getItem("tareas");
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error("Error al leer localStorage:", error);
    return [];
  }
}

const form = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const listaTareas = document.getElementById("task-list");

const botonLimpiarTodas = document.createElement("button");
botonLimpiarTodas.type = "button";
botonLimpiarTodas.id = "clear-all-btn";
botonLimpiarTodas.className = "btn-secondary";
botonLimpiarTodas.textContent = "Limpiar todas";
botonLimpiarTodas.hidden = true;

if (listaTareas && listaTareas.parentNode) {
  listaTareas.parentNode.insertBefore(botonLimpiarTodas, listaTareas);
}

const guardarTareas = (lista) => {
  localStorage.setItem("tareas", JSON.stringify(lista));
}

const actualizarBotonLimpiar = () => {
  botonLimpiarTodas.hidden = tareas.length === 0;
};

const crearElementoTarea = (tarea) => {
  const elementoLista = document.createElement("li");
  elementoLista.dataset.id = tarea.id;

  const textoTarea = document.createElement("span");
  textoTarea.textContent = tarea.texto;

  const botonEliminar = document.createElement("button");
  botonEliminar.type = "button";
  botonEliminar.textContent = "Eliminar";

  botonEliminar.addEventListener("click", () => {
    tareas = tareas.filter((item) => item.id !== tarea.id);
    guardarTareas(tareas);
    elementoLista.remove();
    actualizarBotonLimpiar();
  });

  elementoLista.append(textoTarea, botonEliminar);
  return elementoLista;
}

const renderizarLista = (lista) => {
  if (!listaTareas) return;
  listaTareas.replaceChildren(...lista.map(crearElementoTarea));
  actualizarBotonLimpiar();
}

botonLimpiarTodas.addEventListener("click", () => {
  if (tareas.length === 0) return;

  tareas = [];
  guardarTareas(tareas);
  renderizarLista(tareas);
});

let tareas = cargarTareas();
renderizarLista(tareas);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  if (!taskText) return;

  const nuevaTarea = {
    id: crypto.randomUUID(),
    texto: taskText,
  };

  tareas.push(nuevaTarea);
  guardarTareas(tareas);
  listaTareas.appendChild(crearElementoTarea(nuevaTarea));
  actualizarBotonLimpiar();

  taskInput.value = "";
  taskInput.focus();
});

//Ejercicio 8

console.log('CALCULATIONS');
console.log(sumar(5, 8));
console.log(restar(10, 9));
console.log(multiplicar(6, 5));

console.log('STORAGE');
console.log('Se salva dato "OPR" con key "data": ', saveData('data', 'OPR'));
console.log('Se recupera dato aguardado: ', getData('data'));
console.log('Se elimina dato guardado: ', removeData('data'));

console.log('TASK');
console.log('se agurda la siguiente tarea: Realizar pedido de comida ');
console.table(addTask('Realizar pedido de comida'));
console.log('se agurda la siguiente tarea: Correr en las mañanas ');
console.table(addTask('Correr en las mañanas'));
console.log('Se recuperan la lista de tareas completa: ');
console.log(getTasks());
console.log('Se elimina la segunda task: Correr en las mañanas');
console.log(deleteTask('Correr en las mañanas', getTasks()));