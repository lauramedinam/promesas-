function* nombres(lista: string[]) {
    for (let nombre of lista) {
        yield nombre;
    }
}

const gen1 = nombres(["Ana", "Luis", "Carlos"]);

console.log(gen1.next().value);
console.log(gen1.next().value);
console.log(gen1.next().value);
