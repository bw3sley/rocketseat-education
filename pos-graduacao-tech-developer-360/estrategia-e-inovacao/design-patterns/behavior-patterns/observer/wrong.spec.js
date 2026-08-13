export class Store {
    constructor() {
        this.isProjectAvailable = false;
    }

    notifyCustomer() {
        if (this.isProjectAvailable) {
            console.log("Product 1 is available!");
        }
    }

    receiveNewProduct() {
        this.isProjectAvailable = true;

        this.notifyCustomer();
    }
}

const store = new Store();

store.notifyCustomer();