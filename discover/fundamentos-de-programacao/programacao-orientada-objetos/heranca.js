class Vehicle {
    tires = 4;

    move(direction) {}
    turn(direction) {}
}

class Motorcycle extends Vehicle {
    constructor() {
        super(); // pull father attributes

        this.tires = 2;
    }
}