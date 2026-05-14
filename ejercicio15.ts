
function autenticarUsuario(user: string, pass: string): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (user === "admin" && pass === "1234") {
                resolve("Login exitoso");
            } else {
                reject("Credenciales incorrectas");
            }
        }, 2000);
    });
}

autenticarUsuario("admin", "1234")
    .then(res => console.log(res))
    .catch(err => console.log(err));
