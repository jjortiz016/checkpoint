const mongoose = require('mongoose');
const ProveedorSchema = mongoose.Schema({
     codigo:{
        type: String,
        required: true
     },
     nombreComercial:{
        type: String,
        required: true
     },
     nit:{
        type: String,
        required: true
     }, 
     digito_verificacion:{
        type: String,
        required: true
     },
     direccion:{
        type: String,
        required: true
     },
     telefono:{
        type: String,
        required: true
     },
     email:{
        type: String,
        required: true
     },
     contactoProveedor:{
        type: String,
        required: true
     },
     ActividadEconomica:{
        type : String,
        required: true
     },
     fecha_creacion:{
        type: Date,
        default: Date.now
     }    
  
});

module.exports = mongoose.model('Proveedor', ProveedorSchema);
