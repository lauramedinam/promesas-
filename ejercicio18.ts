
function tarea(nombre: string, tiempo: number): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Tarea ${nombre} completada`);
        }, tiempo);
    });
}

function* listaTareas() {
    yield tarea("A", 1000);
    yield tarea("B", 2000);
    yield tarea("C", 1500);
}

async function ejecutar() {
    const gen = listaTareas();

    for (let t of gen) {
        const resultado = await t;
        console.log(resultado);
    }
}

ejecutar();