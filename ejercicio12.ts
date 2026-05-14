
function* numeros(): Generator<number, void, number | undefined> {
    let num = 1;

    while (true) {
        let nuevo = yield num;
        if (nuevo !== undefined) {
            num = nuevo;
        } else {
            num++;
        }
    }
}

const gen3 = numeros();

console.log(gen3.next().value);
console.log(gen3.next().value);
console.log(gen3.next(10).value);
console.log(gen3.next().value);     