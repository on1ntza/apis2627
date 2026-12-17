const API_URL = "https://apis2627.onrender.com";

export async function obtenerNombre() {
    const response = await fetch(`${API_URL}/maquina/nombre`);

    if (!response.ok) {
        throw new Error("No se pudo obtener el nombre de la máquina");
    }

    return response.json();
}

export async function obtenerPagos() {
    const response = await fetch(`${API_URL}/maquina/pagos`);

    if (!response.ok) {
        throw new Error("No se pudieron obtener los métodos de pago");
    }

    return response.json();
}

export async function obtenerProductos() {
    const response = await fetch(`${API_URL}/maquina/inventario`);

    if (!response.ok) {
        throw new Error("No se pudieron obtener los métodos de pago");
    }

    return response.json();
}

export async function modificarPago(modoPago, habilitado) {
    const response = await fetch(`${API_URL}/maquina/pagos/${modoPago}`,{
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            // Add authorization if your API requires it:
            // 'Authorization': 'Bearer YOUR_TOKEN'
        },
        body: JSON.stringify({ habilitado: habilitado }),
    });

    if (!response.ok) {
        throw new Error("No se pudieron obtener los métodos de pago");
    }

    return response.json();
}
//todo
export async function modificarCantidad(producto, cantidad) {
    const response = await fetch(`${API_URL}/maquina/inventario/${producto}`,{
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            // Add authorization if your API requires it:
            // 'Authorization': 'Bearer YOUR_TOKEN'
        },
        body: JSON.stringify({cantidad: cantidad }),
    });

    if (!response.ok) {
        throw new Error("No se pudieron obtener los métodos de pago");
    }

    return response.json();
}
export async function modificarPrecio(producto, precio) {
    const response = await fetch(`${API_URL}/maquina/inventario/${producto}`,{
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            // Add authorization if your API requires it:
            // 'Authorization': 'Bearer YOUR_TOKEN'
        },
        body: JSON.stringify({precio: precio }),
    });

    if (!response.ok) {
        throw new Error("No se pudieron obtener los métodos de pago");
    }

    return response.json();
}


export async function anadirProducto(codigo, nombre, categoria, precio, stock, stockMax) {
    const response = await fetch(`${API_URL}/maquina/inventario`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            // Add authorization if your API requires it:
            // 'Authorization': 'Bearer YOUR_TOKEN'
        },
        body: JSON.stringify({
            producto: {
                codigo: codigo,
                nombre: nombre,
                categoria: categoria,
                precio: precio
            },
            stock_actual: stock,
            stock_max: stockMax
        }),
    });

    if (!response.ok) {
        throw new Error("No se pudo añadir el producto");
    }

    return response.json();
}