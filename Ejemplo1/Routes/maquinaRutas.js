const express = require('express');
const router = express.Router();

const maquina = require('../maquina.json');


router.get("/nombre",f_nombre);

router.get("/inventario",f_inventario);

router.get("/pagos",f_mPago);



router.get("/pagos/:modoPago",f_habilitado);



router.get("/monedas", f_monedas);

router.post("/inventario", f_nuevoProducto);

router.patch("/pagos/:modoPago", f_modifHabilitado );



router.patch("/inventario/:producto", f_modifProducto );

router.delete("/inventario/", f_eliminarProducto );

function f_nombre(req, res) {
    console.log("--Nombre--" + maquina.Nombre);
    res.status(200).json({"Nombre": maquina.Nombre});
}

function f_inventario(req, res) {
    console.log("--Inventario--");
    res.status(200).json(maquina.inventario);
}

function f_mPago(req, res) {
    console.log("--Pago--");

    let pagos = maquina.Configuracion.pago;
    let pagosH = {};

    for (let key in pagos) {
        if (pagos[key].habilitado) {
            pagosH[key] = pagos[key];
        }
    }

    res.status(200).json(pagosH);
}

function f_habilitado(req, res) {
    let pagoS = req.params.modoPago;
    let habilitado = false;
    switch (pagoS) {
        case "efectivo":
            habilitado = maquina.Configuracion.pago.efectivo.habilitado;
            break;
        case "tarjeta":
            habilitado = maquina.Configuracion.pago.tarjeta.habilitado;
            break;
        case "contactless":
            habilitado = maquina.Configuracion.pago.contactless.habilitado;
            break;
        default:
            habilitado = false;
    }


    res.status(200).json({habilitado:habilitado});
}

const fs = require('fs');

function f_monedas(req, res) {
    if(maquina.Configuracion.pago.efectivo.habilitado){
        res.status(200).json({monedas:maquina.Configuracion.pago.efectivo.monedas});
    }else{
        res.status(200).json({mensaje:"Efectivo no habilitado."});
    }

}

function f_nuevoProducto(req, res) {
    let nuevoProducto = req.body;
    console.log(nuevoProducto);
    maquina.inventario.push(nuevoProducto);
    res.status(200).json({mensaje:"Producto añadido."});
}

function  f_modifHabilitado(req, res) {
    let pagoS = req.params.modoPago;
    let habilitadoS = req.body.habilitado;
    //console.log(pagoS + ": " + habilitadoS);
    maquina.Configuracion.pago[pagoS].habilitado = habilitadoS;
    res.status(200).json({mensaje:"Pago modificado"});
}

function f_modifProducto(req, res) {
    let idProducto = req.params.producto;
    let {cantidad,precio} = req.body;
    maquina.inventario.map((producto) => {
        if (producto.producto.codigo==idProducto){
            if (cantidad){
                producto.stock_actual+=Number(cantidad);
            }
            if (precio){
                producto.producto.precio = 1.2;
                let precioant = Number(producto.producto.precio.toFixed(2));
                producto.producto.precio=(precioant + Number(precio.toFixed(2))).toFixed(2);
            }

        }
    });
    // maquina.Configuracion.pago[pagoS].habilitado = habilitadoS;
    res.status(200).json({mensaje:"Stock actualizado"});
}


function  f_eliminarProducto(req, res) {
    let codigo = req.body.codigo;
    for (let i in maquina.inventario) {
        if(maquina.inventario[i].producto.codigo == codigo){
            maquina.inventario.splice(i, 1);
        }
    }
    res.status(200).json({mensaje:"Eliminado"});
}


module.exports = router;
