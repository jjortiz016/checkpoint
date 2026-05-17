const proveedor = require('../models/proveedor');

const proveedorCtrl = {};

//* METOODS**//


// traer todos los proveedores
proveedorCtrl.getProveedores = async (req, res) => {
    
    
    try{
        const proveedores = await proveedor.find();
        res.status(200).json(proveedores);
    }catch(error){
        res.status(500).json({error: error.message});
    }

};  

//traer proveedor un solo proveedor por id

proveedorCtrl.getProveedorById = async (req, res) => {
    try{
        const{id} = req.params;
        const proveedorEncontrado = await proveedor.findById(id);
        res.status(200).json(proveedorEncontrado);
    }
     catch(error){
        res.status(500).json({error: error.message});

     }
    }


    //crear proveedor

 proveedorCtrl.createProveedores = async (req, res) => {

    try{
        if (Array.isArray(req.body)) {
            // Si req.body es un array, inserta múltiples documentos
            const nuevosProveedores = await proveedor.insertMany(req.body);
            res.status(201).json(nuevosProveedores);
        } else {
            // Si req.body es un objeto, inserta un solo documento
            const nuevoProveedor = new proveedor(req.body);
            await nuevoProveedor.save();
            res.status(201).json(nuevoProveedor);
        }
    }catch(error){
        res.status(400).json({error: error.message});
    
    }
  };

// actualizar proveedor por id
proveedorCtrl.updateProveedor = async (req, res) => {     
    try{
        const{id} = req.params;
        const proveedorActualizado = await proveedor.findByIdAndUpdate(id, req.body, { new: true, runValidators: true }); // se utiliza new:true para que devuelva el nuevo objeto modificado  y no el anterior que estaba

        if(!proveedorActualizado){
             return res.status(404).json({error: 'Proveedor no encontrado'});

        }
       res.status(200).json(proveedorActualizado);
        
    }catch(error){
        res.status(500).json({error: error.message});
    }
};


// eliminar proveedor por id
proveedorCtrl.deleteProveedor = async (req, res) => {

            try{
                const{id} = req.params;
                const proveedorEliminado = await proveedor.findByIdAndDelete(id);      
                if(!proveedorEliminado){
                    return res.status(404).json({error: 'Proveedor no encontrado'});
                    
                }
                res.status(200).json({message: 'Proveedor eliminado'});
            }catch (error){
                res.status(500).json({error: error.message});
            }
    };


    //exportatmos el modulo
    module.exports = proveedorCtrl;