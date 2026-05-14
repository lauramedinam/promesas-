function* pares() {
    for (let i = 0; i <= 20; i += 2) {
        yield i;
    }
}
for (let numero of pares()) {
    console.log(numero);
}