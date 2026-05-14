
function obtenerNumeros2(): Promise<number[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([1, 2, 3, 4]);
        }, 2000);
    });
}

function* cuadrados(numeros: number[]) {
    for (let n of numeros) {
        yield n * n;
    }
}

obtenerNumeros2().then((nums) => {
    const gen = cuadrados(nums);

    for (let valor of gen) {
        console.log(valor);
    }
});