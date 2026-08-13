import { Subject } from './subject.js';

export class Store extends Subject {
    constructor() {
        super()
    }

    add(observer) {
        this.observers.push(observer);
    }

    remove(observer) {
        this.observers = this.observers.filter(sub => sub !== observer);
    }

    notify() {
        console.log('Notifying...');

        this.observers.forEach((observer) => observer.update());
    }

    receiveNewProduct() {
        this.notify();

        console.log('New product arrived!');
    }
}
