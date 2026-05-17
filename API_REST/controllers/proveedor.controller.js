const proveedor = require('../models/proveedor');

const proveeedorCtrl = {};

//* METOODS**//


// traer todos los proveedores
proveeedorCtrl.getProveedores = async (req, res) => {
    
    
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
        const proveedor = await proveedor.findById(id);
        res.status(200).json(proveedor);
    }
     catch(error){
        res.status(500).json({error: error.message});

     }
    }


    //crear proveedor

 proveedorCtrl.createProveedores = async (req, res) => {

    try{
        const nuevoProveedor = new proveedor(req.body);
        await nuevoProveedor.save();
        res.status(201).json(nuevoProveedor);
    }catch(error){
        res.status(400).json({error: error.message});
    
    }
  };

// actualizar proveedor por id
proveedorCtrl.updateProveedor = async (req, res) => {     
    try{
        const{id} = req.params;
        const proveedorActualizado = await proveedor.findByIdAndUpdate(id, req.body);

        if(!proveedorActualizado){
             return res.status(404).json({error: 'Proveedor no encontrado'});

        }
       res.status(200).json(proveedorActualizado);
        
    }catch{
        res.status(500).json({error: error.message});
    }
};


// eliminar proveedor por id
proveedorCtrl.deleteProveedor = async (req, res) => {

            try{
                const{id} = req.params;
                const proveedorEliminado = await proveedor.findByIdAndDelete(id);      
                if(!proveedorEliminado){
                    return req.status(404).json({error: 'Proveedor no encontrado'});
                    
                }
            }catch (error){
                res.status(500).json({error: error.message});
            }
    };


    //exportatmos el modulo
    module.exports = proveedorCtrl;