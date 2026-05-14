
function usuarios(): Promise<string[]> {
    return new Promise(resolve => setTimeout(() => resolve(["Ana"]), 2000));
}

function productos(): Promise<string[]> {
    return new Promise(resolve => setTimeout(() => resolve(["Café"]), 1500));
}

function pedidos(): Promise<string[]> {
    return new Promise(resolve => setTimeout(() => resolve(["Pedido1"]), 1000));
}

Promise.all([usuarios(), productos(), pedidos()])
    .then((res) => {
        console.log(res);
    })
    .catch((err) => console.log(err));