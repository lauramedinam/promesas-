function ValidacionEdad(edad: number): Promise<string> {
    return new Promise((resolve, reject) => {
        if (edad >= 18) {
            resolve("eres mayor de edad");
        } else {
            reject("eres menor edad");
        }
    });
}
ValidacionEdad(17)
    .then((res) => console.log(res))
    .catch((error) => console.log(error))