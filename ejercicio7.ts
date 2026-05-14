function* generarNumeros() {
    for (let i = 1; i <= 5; i++) {
        yield i;
    }
}

const generar = generarNumeros();

for (let numero of generar) {
    console.log(numero);
}