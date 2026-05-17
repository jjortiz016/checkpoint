const { default: mongoose } = require("mongoose")
const URI = 'mongodb://localhost:27017/checkpoint';
mongoose.connect(URI)
.then(() => console.log('Base de datos conectada'))
.catch(err => console.error(err));
module.exports = mongoose;

