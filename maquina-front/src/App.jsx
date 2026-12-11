import { useEffect, useState } from "react";
import { obtenerNombre, obtenerPagos, obtenerProductos } from "./api";
import "./App.css";

function App() {
    const [nombre, setNombre] = useState("");
    const [pagos, setPagos] = useState(null);
    const [productos, setProductos] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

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
                        <h3>Efectivo</h3>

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
                    <h3>Efectivo no habilitado</h3>
                )}

                <h3>{pagos.tarjeta ? "Tarjeta habilitada" : "Tarjeta no habilitada"}</h3>

                <h3>
                    {pagos.contactless
                        ? "Contactless habilitado"
                        : "Contactless no habilitado"}
                </h3>
            </section>
            <section>
                <table>
                    <thead>
                    <th>Nombre</th>
                    <th>Precio</th>
                    <th>Categoría</th>
                    <th>Stock</th>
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
                    </tbody>
                </table>
            </section>
        </main>
    );
}

export default App;