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