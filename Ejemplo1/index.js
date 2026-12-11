const express = require('express'); //Importa el módulo express
const app = express(); //Crea una instancia de la aplicación Express.
const port = 3000; //Define el número de puerto en el que el servidor va a escuchar conexiones.
const cors = require('cors');
const rutaProductos = require("./Routes/productosRutas");
const rutaMaquina = require("./Routes/maquinaRutas");

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
}); //Inicia el servidor.

app.use(express.json()); // Este middleware le dice a Express que debe interpretar automáticamente el cuerpo de las solicitudes en formato JSON.
app.use(cors());

// Servir archivos estáticos
app.use(express.static('Vista'));

app.use("/productos",rutaProductos);
app.use("/maquina",rutaMaquina);
