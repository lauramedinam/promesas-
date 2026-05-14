
function cargarUsuarios(): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Ana", "Luis"]), 2000);
    });
}

function cargarProductos(): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Café", "Pan"]), 1500);
    });
}

function cargarPedidos(): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Pedido1", "Pedido2"]), 1000);
    });
}

Promise.all([cargarUsuarios(), cargarProductos(), cargarPedidos()])
    .then((resultados) => {
        console.log(resultados);
    });
