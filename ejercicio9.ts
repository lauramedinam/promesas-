function* infinito() {
    let i = 1;
    while (true) {
        yield i++;
    }
}
const gen = infinito();

for (let i = 0; i < 10; i++) {
    console.log(gen.next().value);
}