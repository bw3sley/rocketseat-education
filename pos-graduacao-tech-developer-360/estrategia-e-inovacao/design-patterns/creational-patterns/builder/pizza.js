export class Pizza {
    constructor(size, crust, cheese, toppings) {
        this.size = size;
        this.crust = crust;
        this.cheese = cheese;
        this.toppings = toppings;
    }
}

export class PizzaBuilder {
    constructor() {
        this.reset();
    }

    reset() {
        this.size = "medium";
        this.crust = "thin";
        this.cheese = false;
        this.toppings = [];
    }

    setSize(size) {
        this.size = size;

        return this;
    }

    setCrust(crust) {
        this.crust = crust;

        return this;
    }

    addCheese() {
        this.cheese = true;

        return this;
    }

    addTopping(topping) {
        this.toppings.push(topping);

        return this;
    }

    build() {
        const pizza = new Pizza(this.size, this.crust, this.cheese, this.toppings);
        
        this.reset();
        
        return pizza;
    }
}

export class PizzaDirector {
    constructor(builder) {
        this.builder = builder;
    }

    makeMargherita() {
        return this.builder
            .setSize("medium")
            .setCrust("thin")
            .addCheese()
            .addTopping("tomato")
            .addTopping("basil")
            .build();
    }

    makePepperoni() {
        return this.builder
            .setSize("large")
            .setCrust("thick")
            .addCheese()
            .addTopping("pepperoni")
            .addTopping("onions")
            .build();
    }
}