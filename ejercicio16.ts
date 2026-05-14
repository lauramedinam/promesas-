
function* npares(arreglo: number[]) {
    for (let num2 of arreglo) {
        if (num2 % 2 === 0) {
            yield num2;
        }
    }
}

const numero2 = [1, 2, 3, 4, 5, 6];

for (let n2 of npares(numero2)) {
    console.log(n2);
}