# Laboratorio JavaScript ES6+ (Parte 2) – Coderfy

**Guía práctica progresiva: Asincronía, APIs REST, Fetch y Webhooks**  
**Nivel:** Intermedio  
**Prerrequisito:** Haber completado la Práctica 1 (Task Manager con LocalStorage y Módulos ES6)  
**Entorno:** GitHub Codespaces + Live Server

---

## Introducción

En la primera sesión construiste un **Task Manager** modular capaz de guardar información en el navegador mediante `LocalStorage`. Sin embargo, los datos viven aislados en tu computadora.

En esta segunda práctica conectarás tu aplicación con el mundo exterior:

1. Comprenderás la programación asíncrona en JavaScript (`Promesas`, `async / await` y `try / catch`).
2. Consumirás una **API REST pública** (`JSONPlaceholder`) mediante `fetch()` para importar tareas iniciales desde un servidor remoto.
3. Desestructurarás y transformarás respuestas JSON usando métodos ES6 (`map`, `slice`, destructuring).
4. Enviarás datos en formato **JSON** mediante peticiones `POST` hacia un **Webhook** (compatible con `webhook.site` o `n8n`), simulando una automatización real cada vez que se crea o completa una tarea.

---

## Estructura de carpetas para esta sesión

Sobre la base de tu proyecto anterior, agrega los archivos `api.js` y `webhook.js` dentro de `modules/`:

```text
Laboratorio-JavaScript-ES6-/
│
├── index.html
├── main.js
│
└── modules/
    ├── calculations.js
    ├── storage.js
    ├── tasks.js
    ├── api.js        <-- Nuevo (Consumo de APIs con GET)
    └── webhook.js    <-- Nuevo (Integración con Webhooks mediante POST)

```
## Bloque de Calentamiento (Ejercicios Guiados en Clase)

### Calentamiento: Sincronía vs Promesas ( ``` Promise { <pending > } ```)

Antes de modificar los módulos de tu Task Manager, ejecuta y analiza estos 4 ejercicios rápidos en `main.js` para dominar cómo JavaScript maneja las esperas y las peticiones de red.

Calentamiento 1: Sincronía vs. Promesas (Promise { <pending> })
JavaScript es de un solo hilo (single-threaded). Para no congelar la interfaz mientras espera datos de internet, entrega una Promesa (un recibo temporal mientras llega el dato).
```
console.log("1. Abriendo el Task Manager...");

const consultaBD = new Promise((resolve) => {
  setTimeout(() => {
    resolve("Datos recibidos desde el servidor");
  }, 2000);
});

// ERROR CLÁSICO: Imprimir la promesa sin esperarla
console.log("2. Resultado inmediato:", consultaBD);

console.log("3. El usuario ya puede seguir usando la interfaz");
```
Observa: El paso 3 aparece antes de que pasen los 2 segundos, y el paso 2 muestra una promesa pendiente porque aún no se resuelve.

### Calentamiento 2: Consumir Promesas con ``` async / await ``` y ``` try / catch ```
Para esperar el resultado sin bloquear la aplicación y capturar errores de red de forma limpia:
```
function descargarUsuario(exito = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (exito) {
        resolve({ id: 101, nombre: "Jorge", rol: "Instructor" });
      } else {
        reject(new Error("Se perdió la conexión con el servidor"));
      }
    }, 1500);
  });
}

async function iniciarSesion() {
  console.log("Cargando perfil...");
  try {
    // Prueba cambiar 'true' por 'false' para comprobar cómo actúa el catch
    const usuario = await descargarUsuario(true);
    console.log("Bienvenido:", usuario.nombre, "-", usuario.rol);
  } catch (error) {
    console.error("Alerta:", error.message);
  } finally {
    console.log("Proceso finalizado (ocultar indicador de carga)");
  }
}

iniciarSesion();
```

### Calentamiento 3: ```fetch()``` real y la validacion de ```response.ok```
fetch() solo entra al catch si se corta el internet; si el servidor devuelve un error 404 o 500, debemos validarlo manualmente con response.ok.
```
async function probarAPI() {
  try {
    // Prueba primero con la URL correcta y luego agrega una 'X' al final para forzar un 404
    const response = await fetch("[https://jsonplaceholder.typicode.com/users/1](https://jsonplaceholder.typicode.com/users/1)");

    console.log("Código de estado HTTP:", response.status);

    if (!response.ok) {
      throw new Error(`El servidor respondió con error ${response.status}`);
    }

    const data = await response.json();
    const { name, email, company } = data;

    console.log("Usuario adaptado:", {
      nombre: name,
      correo: email,
      empresa: company.name
    });
  } catch (error) {
    console.error("Fallo controlado:", error.message);
  }
}

probarAPI();
```
### Calentamiento 4: Enviar datos con HTTP ```POST``` hacia un WebHook
Para enviar información desde el navegador hacia un servicio externo (como webhook.site o n8n), usamos method: "POST", definimos la cabecera Content-Type y serializamos el objeto con JSON.stringify().

```
async function enviarEventoWebhook(tareaNueva) {
  const urlWebhook = "[https://webhook.site/TU-UUID-AQUI](https://webhook.site/TU-UUID-AQUI)"; // Reemplaza con tu URL de prueba

  const paquete = {
    evento: "NUEVA_TAREA",
    fecha: new Date().toISOString(),
    datos: tareaNueva
  };

  try {
    const response = await fetch(urlWebhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(paquete)
    });

    if (!response.ok) {
      throw new Error(`Error al enviar: ${response.status}`);
    }

    console.log("Webhook disparado con éxito.");
  } catch (error) {
    console.error("No se pudo enviar el webhook:", error.message);
  }
}

enviarEventoWebhook({ id: 99, nombre: "Dominar Fetch en JS", completada: false });
```
(Una vez comprendidos estos 4 bloques, limpia los llamados de prueba en main.js y comienza con los ejercicios aplicados al proyecto).

### Nivel 1. Fundamentos de Asincronía

Ejercicio 1. Simular una petición con Promesas y async/await
Tiempo sugerido: 10 minutos

Objetivo: Comprender por qué JavaScript no bloquea la interfaz mientras espera una respuesta y cómo manejar tiempos de espera con Promise y async/await.

Situación
Antes de conectarnos a un servidor real, simularemos una consulta lenta a una base de datos que tarda 2 segundos en responder.

### Instrucciones
1. Crea el archivo ```modules/api.js.```

2. Implementa y exporta una función simularConexionServidor() que retorne una new Promise que se resuelva después de 2000 milisegundos (setTimeout) con el mensaje "Conexión establecida con el servidor de Coderfy".

3. Crea una función async function verificarEstado() que utilice await para esperar la promesa e imprima el resultado en el panel derecho del sandbox.

4. Impórtala y ejecútala en main.js.
```
export function simularConexionServidor() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Conexión establecida con el servidor de Coderfy");
    }, 2000);
  });
}
```

## Preguntas para reflexionar
1. ¿Qué aparece en el panel de consola si llamas a simularConexionServidor() sin usar await o .then()?

2. ¿Por qué await solo puede utilizarse dentro de funciones declaradas con async (o en el nivel superior de un módulo ES6)?

### Nivel 2. Consumo de APIs REST con fetch()
Ejercicio 2. Importar tareas remotas desde una API pública
Tiempo sugerido: 15 minutos

Objetivo: Realizar peticiones HTTP GET, convertir respuestas a JSON, manejar errores con try / catch y adaptar objetos externos a la estructura de tu aplicación.

Situación
Cuando un usuario abre el Task Manager por primera vez y su LocalStorage está vacío, queremos descargar 5 tareas de ejemplo desde la API pública https://jsonplaceholder.typicode.com/todos?_limit=5.

Problema de compatibilidad de datos
La API externa devuelve objetos con estas propiedades en inglés:

```
{
  "userId": 1,
  "id": 1,
  "title": "delectus aut autem",
  "completed": false
}
```
Pero nuestro Task Manager de la Práctica 1 espera esta estructura:
```
{
  id: 1,
  nombre: "delectus aut autem",
  completada: false
}
```
### Instrucciones paso a paso
1. Abre el archivo modules/api.js.

2. Crea y exporta la función asíncrona export async function fetchInitialTasks().

3. Dentro de un bloque try { ... } catch (error) { ... }, realiza la petición:

```
const response = await fetch("[https://jsonplaceholder.typicode.com/todos?_limit=5](https://jsonplaceholder.typicode.com/todos?_limit=5)");
```
4. Verifica que la respuesta sea exitosa evaluando if (!response.ok). Si no lo es, lanza una excepción con:
```
throw new Error(`Error HTTP: ${response.status}`);
```
5. Extrae el arreglo de datos en formato JSON con const data = await response.json();.

6. Transforma cada objeto del arreglo data usando .map() y desestructuración ({ id, title, completed }) para devolver un nuevo arreglo con las propiedades id, nombre y completada.

7. En el bloque catch (error), imprime el error en rojo con console.error() y retorna un arreglo vacío [] para evitar que la interfaz se rompa.

8. Importa fetchInitialTasks en main.js, ejecútala y verifica en el panel derecho del sandbox que se impriman las 5 tareas ya traducidas al español.
### Código base de referencia (modules/api.js)
```
export async function fetchInitialTasks() {
  try {
    const response = await fetch("[https://jsonplaceholder.typicode.com/todos?_limit=5](https://jsonplaceholder.typicode.com/todos?_limit=5)");

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const data = await response.json();

    return data.map(({ id, title, completed }) => ({
      id,
      nombre: title,
      completada: completed
    }));
  } catch (error) {
    console.error("Fallo al obtener tareas iniciales:", error.message);
    return [];
  }
}
```
### Retos adicionales
1. Prueba de fallo: Modifica la URL de la API intencionalmente (por ejemplo a /todos-inexistente) para comprobar cómo actúa tu bloque catch y cómo lo refleja el panel de consola.

2. Propiedad extra: Agrega la propiedad origen: "API" a cada objeto transformado dentro del .map() para distinguir las tareas importadas de las creadas manualmente.

## Ejercicio 3. Integrar la carga inicial con LocalStorage
Tiempo sugerido: 10 minutos

Objetivo: Combinar almacenamiento local con sincronización remota.

Instrucciones
En main.js, actualiza el flujo de arranque de la aplicación:

1. Consulta primero si existen tareas guardadas en LocalStorage (getData("tareas")).

2. Si existen tareas locales (el array tiene longitud mayor a 0), cárgalas directamente sin llamar a la API.

3. Si no hay tareas guardadas, llama a await fetchInitialTasks(), guárdalas en LocalStorage y renderízalas en #task-list.

Reto adicional
Agrega dinámicamente desde JavaScript (en #app-root) un botón "Sincronizar desde API" que permita volver a descargar las tareas remotas y refrescar la lista.

### Nivel 3. Envío de datos y Webhooks (Automatización)
## Ejercicio 4. Enviar eventos JSON mediante HTTP POST
Tiempo sugerido: 15 minutos

Objetivo: Enviar información desde el frontend hacia un servicio externo (Webhook / n8n) configurando cabeceras (Headers) y cuerpo (Body) en formato JSON.

Situación
En arquitecturas modernas, cuando ocurre una acción importante en la interfaz (como crear una nueva tarea o marcarla como completada), la aplicación notifica a un Webhook para disparar flujos automatizados (enviar un mensaje a Telegram, registrar una fila en Google Sheets o crear una tarjeta en Notion mediante n8n).

Preparación del Webhook receptor
1. Abre una pestaña en tu navegador y entra a https://webhook.site (te generará una URL única gratuita al instante sin registro, o utiliza la URL de un nodo Webhook en n8n proporcionada por el instructor).

2. Copia Your unique URL.

### Instrucciones
1. Crea el archivo modules/webhook.js.

2. Define una constante WEBHOOK_URL con la URL que copiaste.

3. Crea y exporta la función asíncrona notifyWebhook(evento, tarea) que realice una petición fetch con método POST:

- method: "POST"

- headers: { "Content-Type": "application/json" }

- body: JSON.stringify({ evento, fecha: new Date().toISOString(), tarea })

4. Imprime en consola con console.log() la confirmación de envío y verifica en la pestaña de webhook.site (o n8n) que el JSON haya llegado correctamente.

### Plantilla base para modules/webhook.js
```
const WEBHOOK_URL = "PEGA_AQUI_TU_URL_DE_WEBHOOK";

export async function notifyWebhook(evento, tarea) {
  if (!WEBHOOK_URL || WEBHOOK_URL.includes("PEGA_AQUI")) {
    console.warn("Webhook no configurado. Omitiendo envío externo.");
    return;
  }

  try {
    const payload = {
      evento,
      origen: "Coderfy-TaskManager",
      timestamp: new Date().toISOString(),
      datos: tarea
    };

    const response = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`El webhook respondió con estado ${response.status}`);
    }

    console.log(`Evento "${evento}" enviado al webhook correctamente.`);
  } catch (error) {
    console.error("Error al notificar al webhook:", error.message);
  }
}
```
### Preguntas para reflexionar
1. ¿Por qué es obligatorio utilizar JSON.stringify(payload) dentro de la propiedad body de fetch?

2. ¿Qué sucede si envías un objeto JavaScript sin incluir la cabecera "Content-Type": "application/json"?

## Nivel 4. Proyecto Integrador Final
### Ejercicio 5. Task Manager Conectado (Local + Cloud + Webhook)
### Tiempo sugerido: 15 minutos
### Objetivo: Unificar el flujo completo de datos entre el usuario, el navegador y servicios externos.

### Requerimientos finales
Tu aplicación debe cumplir con todo el ciclo de vida de datos:

1. Arranque inteligente: Si LocalStorage está vacío, descarga las 5 tareas iniciales desde api.js y las guarda localmente.

2. Creación con notificación: Al agregar una tarea desde el formulario #task-form, además de guardarla en LocalStorage y mostrarla en el DOM, dispara notifyWebhook("TAREA_CREADA", nuevaTarea).

3. Actualización con notificación: Al marcar una tarea como completada, dispara notifyWebhook("TAREA_COMPLETADA", tareaActualizada).

4. Feedback visual: Mientras se ejecuta una petición fetch, muestra un mensaje temporal en el panel izquierdo (por ejemplo: "Sincronizando...") y ocúltalo al terminar usando el bloque finally.

## Parte 5: Entrega de la práctica mediante Pull Request
Una vez que hayas probado que tu Task Manager descarga tareas de la API y envía eventos al Webhook sin errores en consola:

1. Abre la terminal integrada en VS Code (Ctrl + Ñ o Ctrl + `) y asegúrate de estar en una rama con tu nombre:
   ```
   git checkout -b practica-2-tu-nombre
   ```
2.  Guarda y sube tus cambios a tu Fork:
   ```
git add .
git commit -m "Completa Práctica 2: Fetch, APIs y Webhooks"
git push -u origin practica-2-tu-nombre
```
3. Entra a tu repositorio en GitHub (https://github.com/tu-usuario/Laboratorio-JavaScript-ES6-) y haz clic en Compare & pull request.

4. Verifica que el destino sea RoyalMasterDevs/Laboratorio-JavaScript-ES6- (rama main) y haz clic en Create pull request.

5. Por último, ve a https://github.com/codespaces y detén o elimina tu Codespace para conservar tus horas gratuitas.

 

