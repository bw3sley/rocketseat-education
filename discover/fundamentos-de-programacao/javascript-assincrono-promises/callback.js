function print(string) {
    console.log("Outras tarefas");

    console.log(string());
}

print(() => {
    return "Hello World!";
})