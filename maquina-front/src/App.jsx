import { useEffect, useState } from "react";
import {obtenerNombre, obtenerPagos, obtenerProductos, modificarPago, anadirProducto} from "./api";
import "./App.css";

function App() {
    const [nombre, setNombre] = useState("");
    const [pagos, setPagos] = useState(null);
    const [productos, setProductos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [formProducto, setFormProducto] = useState({
        codigo: "",
        nombre: "",
        categoria: "",
        precio: "",
        stock: "",
        stockMax: ""
    });

    useEffect(() => {
        async function cargarDatos() {
            try {
                const [datosNombre, datosPagos, datosProductos] = await Promise.all([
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

    async function cambiarPago(modoPago, nuevoEstado) {
        try {
            await modificarPago(modoPago, nuevoEstado);
            const pagosActualizados = await obtenerPagos();
            setPagos(pagosActualizados);
        } catch (err) {
            setError(err.message);
        }
    }

    async function nuevoProducto(codigo, nombre, categoria, precio, stock, stockmax) {
        try {
            await anadirProducto(codigo, nombre, categoria, precio, stock, stockmax);
            const productosActualizados = await obtenerProductos();
            setProductos(productosActualizados);
        } catch (err) {
            setError(err.message);
        }
    }

    if (cargando) {
        return <p>Cargando datos de la máquina...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <main>
            <h1>{nombre}</h1>

            <section>
                <h2>Métodos de pago</h2>
                {pagos.efectivo ? (
                    <>
                        <h3>Efectivo habilitado</h3>
                        <button onClick={() => cambiarPago("efectivo", false)}>
                            Deshabilitar efectivo
                        </button>

                        <h4>Monedas</h4>
                        <ul>
                            {pagos.efectivo.monedas.map((moneda) => (
                                <li key={`moneda-${moneda}`}>{moneda} €</li>
                            ))}
                        </ul>

                        <h4>Billetes</h4>
                        <ul>
                            {pagos.efectivo.billetes.map((billete) => (
                                <li key={`billete-${billete}`}>{billete} €</li>
                            ))}
                        </ul>
                    </>
                ) : (
                    <>
                        <h3>Efectivo no habilitado</h3>
                        <button onClick={() => cambiarPago("efectivo", true)}>
                            Habilitar efectivo
                        </button>
                    </>
                )}
                {pagos.tarjeta ? (
                    <>
                        <h3>Tajeta habilitada</h3>
                        <button onClick={() => cambiarPago("tarjeta", false)}>
                            Deshabilitar tarjeta
                        </button>
                    </>
                ) : (
                    <>
                        <h3>Tajeta no habilitada</h3>
                        <button onClick={() => cambiarPago("tarjeta", true)}>
                            Habilitar tarjeta
                        </button>
                    </>
                )}

                {pagos.contactless ? (
                    <>
                        <h3>Contactless habilitada</h3>
                        <button onClick={() => cambiarPago("contactless", false)}>
                            Deshabilitar contactless
                        </button>
                    </>
                ) : (
                    <>
                        <h3>Contactless no habilitada</h3>
                        <button onClick={() => cambiarPago("contactless", true)}>
                            Habilitar contactless
                        </button>
                    </>
                )}
            </section>
            <section>
                <table>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Precio</th>
                            <th>Categoría</th>
                            <th>Stock</th>
                        </tr>
                    </thead>
                    <tbody>
                {productos.map((producto) => (
                    <tr>
                        <td>{producto.producto.nombre}</td>
                        <td>{producto.producto.precio}€</td>
                        <td>{producto.producto.categoria}</td>
                        <td>{producto.stock_actual}</td>
                    </tr>
                )) }
                <tr>
                    <td>
                        <input
                            type="text"
                            placeholder="Código"
                            value={formProducto.codigo}
                            onChange={(e) => setFormProducto({ ...formProducto, codigo: e.target.value })}
                        />
                    </td>
                    <td>
                        <input
                            type="text"
                            placeholder="Nombre"
                            value={formProducto.nombre}
                            onChange={(e) => setFormProducto({ ...formProducto, nombre: e.target.value })}
                        />
                    </td>
                    <td>
                        <input
                            type="text"
                            placeholder="Categoría"
                            value={formProducto.categoria}
                            onChange={(e) => setFormProducto({ ...formProducto, categoria: e.target.value })}
                        />
                    </td>
                    <td>
                        <input
                            type="number"
                            placeholder="Precio"
                            value={formProducto.precio}
                            onChange={(e) => setFormProducto({ ...formProducto, precio: e.target.value })}
                        />
                    </td>
                    <td>
                        <input
                            type="number"
                            placeholder="Stock"
                            value={formProducto.stock}
                            onChange={(e) => setFormProducto({ ...formProducto, stock: e.target.value })}
                        />
                    </td>
                    <td>
                        <input
                            type="number"
                            placeholder="Stock máx."
                            value={formProducto.stockMax}
                            onChange={(e) => setFormProducto({ ...formProducto, stockMax: e.target.value })}
                        />
                    </td>
                    <td>
                        <button
                            onClick={
                                async () => {
                                    await nuevoProducto(
                                        formProducto.codigo,
                                        formProducto.nombre,
                                        formProducto.categoria,
                                        Number(formProducto.precio),
                                        Number(formProducto.stock),
                                        Number(formProducto.stockMax)
                                    );
                                    // Limpiar las cajas después de añadir
                                    setFormProducto({ codigo: "", nombre: "", categoria: "", precio: "", stock: "", stockMax: "" });
                                    // Recargar la tabla de productos
                                    const productosActualizados = await obtenerProductos();
                                    setProductos(productosActualizados);
                                }
                            }
                        >
                            Añadir nuevo producto
                        </button>
                    </td>
                </tr>

                    </tbody>
                </table>



            </section>
        </main>
    );
}

export default App;