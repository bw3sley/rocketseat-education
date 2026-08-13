export class ProductCollection {
    constructor() {
        this.products = [];
    }

    add(product) {
        this.products.push(product);
    }

    createIterator() {
        return new Iterator(this.products);
    }
}