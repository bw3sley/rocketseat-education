class Queue {
    constructor() {
        this.data = []
    }

    enqueue(item) {
        this.data.push(item);
        console.log(`Entrou na fila: ${item}`);
    }

    dequeue() {
        const item = this.data.shift();
        console.log(`Saiu da fila: ${item}`);
    }   
}

const line = new Queue();

line.enqueue("Wesley");
line.enqueue("Vitória");
line.enqueue("Lucas");

line.dequeue();
line.dequeue();
line.dequeue();