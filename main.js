// Laboratorio JavaScript ES6+ - Coderfy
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
const sumar = (a, b) => {
  return a + b;
}

const restar = (a, b) => {
  if (a > b) {
    return a - b;
  } else {
    return `No Se puede restar`
  }
}

const multiplicar = (a, b) => {
  return a * b;
}

console.log(sumar(5, 8));
console.log(restar(10, 9));
console.log(multiplicar(6, 5));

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

