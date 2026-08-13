import { UserCollection } from "./user-collection";

import { ProductCollection } from "./product-collection";

const users = new UserCollection();

for (let counter = 0; counter <= 5; counter++) {
    const age = counter + 18;

    users.add({ name: `John Doe ${counter}`, age: age });
}

const usersIterator = users.createIterator();

console.log("Iterating on users: ");

while (usersIterator.hasNext()) {
    console.log(usersIterator.next())
}

const products = new ProductCollection();

for (let counter = 0; counter <= 5; counter++) {
    const price = counter + 4500;

    products.add({ name: `Product ${counter}`, price: price });
}

const productsIterator = products.createIterator();

console.log("Iterating on products: ");

while (productsIterator.hasNext()) {
    console.log(productsIterator.next())
}

console.log("Reverse iterating on products: ");

while (productsIterator.hasPrevious()) {
    console.log(productsIterator.previous())
}