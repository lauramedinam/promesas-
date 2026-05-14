
function obtenerUsuarios(): Promise<any[]> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve([
                { id: 1, nombre: "Ana", correo: "ana@email.com" },
                { id: 2, nombre: "Luis", correo: "luis@email.com" }
            ]);
        }, 3000);
    });
}

obtenerUsuarios()
    .then((usuarios) => {
        usuarios.forEach(u => {
            console.log(`ID: ${u.id} - Nombre: ${u.nombre} - Correo: ${u.correo}`);
        });
    })
    .catch((error) => {
        console.log(error);
    });