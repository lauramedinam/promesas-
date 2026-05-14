
function obtenerNumeros(): Promise<number[]> {
    return Promise.resolve([1, 2, 3, 4, 5]);
}
obtenerNumeros()
    .then((numeros) => {
        return numeros.map(n => n * n);
    })
    .then((resultado) => {
        console.log(resultado);
    });
