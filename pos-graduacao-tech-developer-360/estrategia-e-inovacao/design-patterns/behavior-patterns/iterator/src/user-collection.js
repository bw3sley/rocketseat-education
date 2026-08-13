import { Iterator } from "./iterator";

export class UserCollection {
    constructor() {
        this.users = [];
    }

    add(user) {
        this.users.push(user);
    }

    createIterator() {
        return new Iterator(this.users);
    }
}