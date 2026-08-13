import { Pizza, PizzaBuilder, PizzaDirector } from "./pizza";

const margherita = new Pizza("medium", "thin", "mozzarella", ["tomato", "basil"]);
const pepperoni = new Pizza("large", "thick", "cheddar", ["pepperoni", "onions"]);

console.log(margherita);
console.log(pepperoni);

const pepperoniBuilder = new PizzaBuilder()
    .setSize("large")
    .setCrust("thick")
    .addCheese()
    .addTopping("pepperoni")
    .addTopping("onions")
    .build();

console.log(pepperoniBuilder);

const builder = new PizzaBuilder();
const director = new PizzaDirector();

const margherita2 = director.makeMargherita();
const pepperoni2 = director.makePepperoni();

console.log(margherita2);
console.log(pepperoni2);
