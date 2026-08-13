class Truck {
    deliver() {
        console.log("Delivery done by truck!")
    }
}

class Ship {
    deliver() {
        console.log("Delivery done by ship!")
    }
}

const transportType = "truck";

let transport;

if (transportType === "truck") {
    transport = new Truck()
}

else if (transportType === "ship") {
    transport = new Ship()
}

transport.deliver()