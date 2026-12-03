const express = require('express');
const router = express.Router();



router.get('/', f_todosProductos);
router.get('/:nombre', f_datosProducto);



router.post('/', f_nuevoProducto);

router.get('/', f_todosPedidos);

function f_todosProductos(req, res) {
    console.log("----Productos----");
    console.log(req.query);
    res.status(404).json({"mensaje": "Se están devolviendo todos los productos","query":req.query});

}

function f_todosPedidos(req, res) {
    console.log("----Pedidos----");
}

function f_datosProducto(req, res) {
    console.log("----Datos----");
    console.log(req.params);
}

function f_nuevoProducto(req, res) {
    console.log("----NuevoProducto---");
    console.log(req.body);
}

module.exports = router;
