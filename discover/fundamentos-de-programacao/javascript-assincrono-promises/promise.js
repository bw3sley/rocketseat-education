const accept = false;

console.log("Pedindo uber...");

const Uber = new Promise((resolve, reject) => {
    if(accept == false) return reject("Pedido negado!");
    
    resolve("Pedido aceito!");
});

Uber
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Finalizada!"))

console.log("Aguardando...");