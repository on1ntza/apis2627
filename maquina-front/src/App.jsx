import { useEffect, useState } from "react";
import {
    obtenerNombre,
    obtenerPagos,
    obtenerProductos,
    modificarPago,
    modificarCantidad,
    modificarPrecio,
    anadirProducto
} from "./api";

import "./App.css";

const formularioVacio = {
    codigo: "",
    nombre: "",
    categoria: "",
    precio: "",
    stock: "",
    stockMax: ""
};




function App() {

    const [nombre, setNombre] = useState("");
    const [pagos, setPagos] = useState(null);
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    const [formProducto, setFormProducto] = useState(formularioVacio);

    // Cargar los datos al iniciar la aplicación
    useEffect(() => {

        async function cargarDatos() {
            try {
                const [datosNombre, datosPagos, datosProductos] =
                    await Promise.all([
                        obtenerNombre(),
                        obtenerPagos(),
                        obtenerProductos()
                    ]);

                setNombre(datosNombre.Nombre);
                setPagos(datosPagos);
                setProductos(datosProductos);

            } catch (err) {
                setError(err.message);
            } finally {
                setCargando(false);
            }
        }

        cargarDatos();

    }, []);

    // Modificar un método de pago
    async function cambiarPago(modoPago, nuevoEstado) {
        try {
            setError("");

            await modificarPago(modoPago, nuevoEstado);

            const pagosActualizados = await obtenerPagos();
            setPagos(pagosActualizados);

        } catch (err) {
            setError(err.message);
        }
    }

    async function masCantidad(producto) {
        try {
            await modificarCantidad(producto, 1);

            const productoActualizados = await obtenerProductos();
            setProductos(productoActualizados);

        } catch (err) {
            setError(err.message);
        }
    }

    async function masPrecio(producto) {
        try {
            await modificarPrecio(producto, 0.1);

            const productoActualizados = await obtenerProductos();
            setProductos(productoActualizados);

        } catch (err) {
            setError(err.message);
        }
    }

    async function menosPrecio(producto) {
        try {
            await modificarPrecio(producto, -0.1);

            const productoActualizados = await obtenerProductos();
            setProductos(productoActualizados);

        } catch (err) {
            setError(err.message);
        }
    }

    async function menosCantidad(producto) {
        try {

            await modificarCantidad(producto, -1);

            const productoActualizados = await obtenerProductos();
            setProductos(productoActualizados);

        } catch (err) {
            setError(err.message);
        }
    }

    // Actualizar los campos del formulario
    function cambiarCampo(e) {
        const { name, value } = e.target;

        setFormProducto({
            ...formProducto,
            [name]: value
        });
    }

    // Añadir un nuevo producto
    async function nuevoProducto(e) {
        e.preventDefault();

        try {
            setError("");
            setGuardando(true);

            await anadirProducto(
                formProducto.codigo,
                formProducto.nombre,
                formProducto.categoria,
                Number(formProducto.precio),
                Number(formProducto.stock),
                Number(formProducto.stockMax)
            );

            // Actualizar la tabla
            const productosActualizados = await obtenerProductos();
            setProductos(productosActualizados);

            // Limpiar el formulario
            setFormProducto({ ...formularioVacio });

        } catch (err) {
            setError(err.message);
        } finally {
            setGuardando(false);
        }
    }

    if (cargando) {
        return <p>Cargando datos de la máquina...</p>;
    }

    return (
        <main className="contenedor">

            <h1>{nombre}</h1>

            {error && <p className="error">Error: {error}</p>}

            {/* MÉTODOS DE PAGO */}

            {pagos && (
                <section className="seccion">

                    <h2>Métodos de pago</h2>

                    <div className="metodos-pago">

                        <div className="tarjeta-pago">
                            <h3>Efectivo</h3>

                            <p>
                                {pagos.efectivo
                                    ? "Habilitado"
                                    : "Deshabilitado"}
                            </p>

                            <button
                                onClick={() =>
                                    cambiarPago("efectivo", !pagos.efectivo)
                                }
                            >
                                {pagos.efectivo
                                    ? "Deshabilitar"
                                    : "Habilitar"}
                            </button>

                            {pagos.efectivo && (
                                <>
                                    <h4>Monedas</h4>
                                    <ul>
                                        {pagos.efectivo.monedas.map(moneda => (
                                            <li key={moneda}>{moneda} €</li>
                                        ))}
                                    </ul>

                                    <h4>Billetes</h4>
                                    <ul>
                                        {pagos.efectivo.billetes.map(billete => (
                                            <li key={billete}>{billete} €</li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </div>

                        {["tarjeta", "contactless"].map(modo => (
                            <div className="tarjeta-pago" key={modo}>

                                <h3>{modo}</h3>

                                <p>
                                    {pagos[modo]
                                        ? "Habilitado"
                                        : "Deshabilitado"}
                                </p>

                                <button
                                    onClick={() =>
                                        cambiarPago(modo, !pagos[modo])
                                    }
                                >
                                    {pagos[modo]
                                        ? "Deshabilitar"
                                        : "Habilitar"}
                                </button>

                            </div>
                        ))}

                    </div>

                </section>
            )}

            {/* PRODUCTOS */}

            <section className="seccion">

                <h2>Productos de la máquina</h2>

                <div className="tabla-contenedor">
                    <table>
                        <thead>
                        <tr>
                            <th>Código</th>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Stock</th>
                        </tr>
                        </thead>

                        <tbody>
                        {productos.map(producto => (
                            <tr key={producto.producto.codigo}>
                                <td>{producto.producto.codigo}</td>
                                <td>{producto.producto.nombre}</td>
                                <td>{producto.producto.categoria}</td>
                                <td>
                                    <button onClick={()=>menosPrecio(producto.producto.codigo)} type="button" disabled={guardando}>
                                        {guardando ? "Guardando..." : "-"}
                                    </button>
                                    {producto.producto.precio} €
                                    <button onClick={()=>masPrecio(producto.producto.codigo)} type="button" disabled={guardando}>
                                        {guardando ? "Guardando..." : "-"}
                                    </button>
                                </td>
                                <td>
                                    <button onClick={()=>menosCantidad(producto.producto.codigo)} type="button" disabled={guardando}>
                                        {guardando ? "Guardando..." : "-"}
                                    </button>{producto.stock_actual}
                                    <button onClick={()=>masCantidad(producto.producto.codigo)} type="button" disabled={guardando}>
                                    {guardando ? "Guardando..." : "+"}
                                </button>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>

            </section>

            {/* FORMULARIO */}

            <section className="seccion">

                <h2>Añadir nuevo producto</h2>

                <form onSubmit={nuevoProducto} className="formulario">

                    <input
                        type="text"
                        name="codigo"
                        placeholder="Código"
                        value={formProducto.codigo}
                        onChange={cambiarCampo}
                        required
                    />

                    <input
                        type="text"
                        name="nombre"
                        placeholder="Nombre"
                        value={formProducto.nombre}
                        onChange={cambiarCampo}
                        required
                    />

                    <input
                        type="text"
                        name="categoria"
                        placeholder="Categoría"
                        value={formProducto.categoria}
                        onChange={cambiarCampo}
                        required
                    />

                    <input
                        type="number"
                        name="precio"
                        placeholder="Precio"
                        min="0"
                        step="0.01"
                        value={formProducto.precio}
                        onChange={cambiarCampo}
                        required
                    />

                    <input
                        type="number"
                        name="stock"
                        placeholder="Stock"
                        min="0"
                        step="1"
                        value={formProducto.stock}
                        onChange={cambiarCampo}
                        required
                    />

                    <input
                        type="number"
                        name="stockMax"
                        placeholder="Stock máximo"
                        min="0"
                        step="1"
                        value={formProducto.stockMax}
                        onChange={cambiarCampo}
                        required
                    />

                    <button type="submit" disabled={guardando}>
                        {guardando ? "Guardando..." : "Añadir producto"}
                    </button>

                </form>

            </section>

        </main>
    );
}

export default App;