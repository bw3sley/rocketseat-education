export class UserCollection {
    constructor() {
        this.users = [];
    }

    add(user) {
        this.users.push(user);
    }

    listAll() {
        return this.users;
    }
}

const users = new UserCollection();

for (let counter = 0; counter <= 5; counter++) {
    const age = counter + 18;

    users.add({ name: `John Doe ${counter}`, age: age });
}

console.log(users.listAll());