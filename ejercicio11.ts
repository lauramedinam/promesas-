
function* fibonacci() {
    let a = 0;
    let b = 1;

    while (true) {
        yield a;
        let siguiente = a + b;
        a = b;
        b = siguiente;
    }
}

const gen2 = fibonacci();

for (let i = 0; i < 10; i++) {
    console.log(gen2.next().value);
}
