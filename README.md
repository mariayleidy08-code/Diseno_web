# Diseño y Desarrollo de Servicios Web – Proyecto (GA7-220501096-AA5-EV03)

**Programa de formación:** Análisis y Desarrollo de Software  
**Aprendiz:** Leidy Yethcenia Muñoz Rodríguez  
**Resultado de aprendizaje:** 220501096-04 – Codificar el software de acuerdo con el diseño establecido.

## Descripción
API RESTful desarrollada en **Node.js** con **Express**, estructurada bajo arquitectura por capas (`routes`, `controllers`, `middlewares`, `data`), con validaciones de entrada, manejo estandarizado de códigos HTTP y documentación técnica completa.

## Requisitos previos
- Node.js v18 o superior
- npm

## Instalación y ejecución
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Copiar el archivo de variables de entorno:
   ```bash
   cp .env.example .env
   ```
3. Iniciar el servidor:
   ```bash
   npm start
   ```
4. El servicio quedará disponible en `http://localhost:3000`.

## Documentación
Consulta el detalle de cada endpoint, parámetros, validaciones y ejemplos JSON en [`docs/DOCUMENTACION_API.md`](docs/DOCUMENTACION_API.md) o importa [`docs/coleccion_postman.json`](docs/coleccion_postman.json) en Postman.
