const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express(); // las constante app tendra ahor el funcionamiento del servidor
const {mongoose} = require('./database'); // nos se requiete todo el archivo si no la conexion

const port = 3000

app.set('port', process.env.PORT || port);

app.use(morgan('dev'));
app.use(express.json()); // metodo que convierte el codigo  para que el servidor entienda el formato que bien del cliente
app.use(express.urlencoded({ extended: true })); // <-- REQUERIDO: Lee datos de formularios
app.use(cors({origin: 'http://localhost:4200'}));

//rutas de globales de nuestro 
const globalRoutes = require('./routes/index.js')
app.use("/api", globalRoutes);


// RUTAS TEMPORAL DE PRUEBA (Para verificar que Express está vivo)
app.get('/', (req, res) => {
    // Si accedes a http://localhost:3000/ en el navegador, verás este mensaje
    res.send('¡Servidor Express Activo en el puerto ' + app.get('port') + '!');
});

app.listen(app.get('port'), () => {
    console.log('puerto de funcionamiento del servidor', app.get('port'));
}); 
