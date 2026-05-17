# Checkpoint
Proyecto CheckPoint programa Ficha: 3335993 - PROGRAMACION DE APLICACIONES Y SERVICIOS PARA LA NUBE Intructor Nelson Serrano Incapie
## Tecnologia
node.js v.24.11.1

## Contenido
Directorio API-REST que contiente api rest en node js que conecta un servidor local MongoDB

## Dependencias utilizadas
body-parser
cors
express
mongoose
morgan
nodemon


## Rutas para prueba de POSTMAN
### Crear proveedor
 metodo POST http://localhost:3000/api/proveedores
 
 ejemplo:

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
