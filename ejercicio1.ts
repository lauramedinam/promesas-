function time(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => resolve("proceso completado correctamente"), 2000);
    });
}
Promise.resolve(123).then((res) => {
    return time();
}).then((res) => {
    console.log(res);
});
