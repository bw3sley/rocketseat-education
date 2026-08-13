export class Logistic {
    createTransport() {
        throw new Error("Method createTransport must be implemented");
    }

    deliverLoad() {
        const transport = this.createTransport();

        transport.deliverLoad();
    }
}