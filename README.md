# Biblioteca de Videojuegos

Aplicación web React + Node.js para gestionar una biblioteca de videojuegos utilizando la API de RAWG.io.

## Tecnologías Utilizadas
- **Frontend:** React, React Router Dom, Bootstrap 5, Axios.
- **Backend:** Node.js, Express, Cors, Axios, Dotenv.
- **Almacenamiento Local:** LocalStorage via Custom Hook.

## Instalación y Ejecución

### 1. Iniciar el Backend (Proxy API)
1. Abre una terminal y navega a la carpeta `backend/`
2. Crea un archivo `.env` tomando como base el archivo `.env.example` y agrega tu API Key de RAWG.
3. Ejecuta `node server.js` (o `npm run dev` si instalaste nodemon). El servidor correrá en `http://localhost:5000`

### 2. Iniciar el Frontend (React)
1. Abre una nueva terminal en la raíz del proyecto.
2. Ejecuta `npm start` o `cmd /c npm start` si PowerShell bloquea el comando.
3. La aplicación se abrirá en `http://localhost:3000`
