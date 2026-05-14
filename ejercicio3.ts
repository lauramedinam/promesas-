function CargarUsuarios(): Promise<string[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["carlos", "juan", "laura"]);
        }, 3000)
    })
}
CargarUsuarios().then((usuarios) => {
    console.log(usuarios);
})