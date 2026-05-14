
function retirar(saldo: number, monto: number): Promise<string> {
    return new Promise((resolve, reject) => {
        if (saldo >= monto) {
            resolve("Retiro exitoso");
        } else {
            reject("Saldo insuficiente");
        }
    });
}
retirar(1000, 600)
    .then((res) => console.log(res))
    .catch((err) => console.log(err));