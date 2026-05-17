const mongoose = require('mongoose');
const ProveedorSchema = mongoose.Schema({
     codigo:{
        type: String,
        require: true
     },
     nombreComercial:{
        type: String,
        require: true
     },
     nit:{
        type: String,
        require: true
     }, 
     digito_verificacion:{
        type: String,
        require: true
     },
     direccion:{
        type: String,
        require: true
     },
     telefono:{
        type: String,
        require: true
     },
     email:{
        type: String,
        require: true
     },
     contactoProveedor:{
        type: String,
        require: true
     },
     ActividadEconomica:{
        type : String,
        require: true
     },
     fecha_creacion:{
        type: Date,
        default: Date.now
     }    
  
});

module.exports = mongoose.model('Proveedor', ProveedorSchema);

