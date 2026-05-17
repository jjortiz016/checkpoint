const express = require('express');
const router = express.Router();


const proveedorCtrl = require('../controllers/proveedor.controller');


router.get('/', proveedorCtrl.getProveedores); // Rutas más limpias (obtener empleados)

router.post('/', proveedorCtrl.createProveedores);//guardar

router.get('/:id', proveedorCtrl.getProveedorById);// obtiene un único empleado

router.put('/:id', proveedorCtrl.updateProveedor); //Actualizar datos (uno a la vez)

module.exports = router;
