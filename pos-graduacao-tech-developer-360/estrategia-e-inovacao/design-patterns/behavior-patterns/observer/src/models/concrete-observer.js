import { Observer } from './observer.js';

export class Customer extends Observer {
    constructor(name) {
        super()

        this.name = name;
    }

    update() {
        console.log(`Customer ${this.name}: product is available`);
    }
} 
