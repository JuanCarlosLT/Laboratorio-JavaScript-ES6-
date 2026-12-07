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
