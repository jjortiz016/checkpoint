const { default: mongoose } = require("mongoose")
const URI = 'mongodb://localhost/checkpoint';
mongoose.connect(URI)
.then(() => console.log('Base de datos conectada'))
.catch(err => console.error(err));
module.exports = mongoose;

