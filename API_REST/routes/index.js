const express = require('express');
const router = express.Router();
/*Este archivo engloba las rutas 
que tendra cada modulo*/
const proveedoresRoutes = require('./proveedorRoutes');
//const productosRoutes = require('.productoRoutes'); todavia no existe solo es de ejemplo


router.use('/proveedores', proveedoresRoutes);
//router.use('/productos', productosRoutes); 
module.exports = router;
