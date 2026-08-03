# Checkpoint
Proyecto CheckPoint programa Ficha: 3335993 - PROGRAMACION DE APLICACIONES Y SERVICIOS PARA LA NUBE Intructor Nelson Serrano Incapie

## Tecnologia
node.js v.24.11.1
Angular 21.2

## Requisitos previos
Tener una base de datos en MongoDB llamada checkpoint corriendo en el puerto 27017

## Contenido
Directorio API-REST que contiene api rest en node js que conecta un servidor local MongoDB
Directorio FRONTEND que contiene aplicación en Angular con una pagina principal, una lista de proveedores, form para crear, editar el proveedor y eliminar el proveedor.

## Dependencias utilizadas
body-parser
cors
express
mongoose
morgan
nodemon

## 📦 Clonar el repositorio

git clone https://github.com/jjortiz016/checkpoint.git
cd checkpoint

## ⚙️ Backend (API_REST - Node.js / Express)
### 1️⃣ Entrar al directorio del backend
cd API_REST

### 2️⃣ Instalar dependencias
npm install

### 3️⃣ Iniciar el servidor
mpm start

## 🌍 Frontend (FRONTEND - Angular)
### 1️⃣ Entrar al directorio del frontend
cd ../FRONTEND

### 2️⃣ Instalar dependencias
npm install

### 3️⃣ Iniciar la aplicación Angular
ng serve

## ⚙️ Estructura del Proyecto (API REST)
```bash
API_REST/
├── controllers/                # Controladores de la API
│   └── proveedor.controller.js
├── models/                     # Modelos de datos (Mongoose o similar)
│   └── proveedor.js
├── routes/                     # Rutas de la aplicación
│   ├── index.js
│   └── proveedorRoutes.js
├── node_modules/               # Dependencias del proyecto
├── app.js                      # Punto de entrada principal de la aplicación
├── database.js                 # Configuración de la base de datos
├── .gitignore                  # Archivos y carpetas ignorados por Git
├── package.json                # Configuración del proyecto y dependencias
├── package-lock.json           # Versión exacta de dependencias instaladas
└── README.md                   # Documentación del proyecto

```
## Depndencia utilizadas en Angular
sweetalert2


## 📂 Estructura del Proyecto (Frontend Angular)
```bash
src/
├── app/
│   ├── proveedores/
│   │   ├── components/              # Componentes que se pueden compartir
│   │   ├── interfaces/              # Interfaz para manejo de datos
│   │   ├── pages/
│   │   │   ├── form-proveedor/      # Formulario del CRUD
│   │   │   │   ├── form-proveedor.html
│   │   │   │   └── form-proveedor.ts
│   │   │   ├── proveedores/         # Lista de registros con una tabla
│   │   │   │   ├── proveedores.css
│   │   │   │   ├── proveedores.html
│   │   │   │   └── proveedores.ts
│   │   ├── services/                # Servicios que manejan la conexión
│   │   └── proveedores.routes.ts    # Rutas de la aplicación por módulo
│   ├── shared/
│   │   ├── components/
│   │   │   ├── footer/              # Footer de la aplicación
│   │   │   │   ├── footer.css
│   │   │   │   ├── footer.html
│   │   │   │   └── footer.ts
│   │   │   ├── navbar/              # Navbar de la aplicación (MENÚ)
│   │   │   │   ├── navbar.css
│   │   │   │   ├── navbar.html
│   │   │   │   └── navbar.ts
│   │   ├── layouts/
│   │   │   └── principal-layout/    # Layout que agrupa navbar, contenido y footer
│   │   │       ├── principal-layout.css
│   │   │       ├── principal-layout.html
│   │   │       └── principal-layout.ts
│   │   ├── pages/
│   │   │   └── home-page/           # Página principal de la aplicación
│   │   │       ├── home-page.html
│   │   │       └── home-page.ts
│   ├── app.css
│   ├── app.html
│   └── app.routes.ts

```
## Rutas para prueba de POSTMAN
### Crear proveedor
 metodo POST http://localhost:3000/api/proveedores
 
 ejemplo:
 ```bash

  {
    "codigo": "PROV-006",
    "nombreComercial": "Dotaciones e Indumentaria del Caribe",
    "nit": "811054321",
    "digito_verificacion": "2",
    "direccion": "Diagonal 32 # 56-78, Cartagena",
    "telefono": "+573205432109",
    "email": "gerencia@dotacionescaribe.com",
    "contactoProveedor": "Diana Carolina Vélez",
    "ActividadEconomica": "1410"
  }
```
### Consultar proveedores
 metodo GET http://localhost:3000/api/proveedores

### Consultar proveedor por id
metodo GET http://localhost:3000/api/proveedores/:id

### Eliminar proveedor por id
Metodo DELETE http://localhost:3000/api/proveedores/:id

### Actualizar proveedor por id
Metodo PUT http://localhost:3000/api/proveedores/:id

Ejemplo:
http://localhost:3000/api/proveedores/6a0a186d025b7b44d5eca163
```bash
{
        "codigo": "PROV-004",
        "nombreComercial": "Comercializadora multialimentos LTDA",
        "nit": "890234567",
        "digito_verificacion": "7",
        "direccion": "Carrera 52 # 74-30, Popayan",
        "telefono": "+573112345678",
        "email": "pedidos@nutrivida.com.co",
        "contactoProveedor": "Martha Lucía Bermudez",
        "ActividadEconomica": "4631"
    }
```
