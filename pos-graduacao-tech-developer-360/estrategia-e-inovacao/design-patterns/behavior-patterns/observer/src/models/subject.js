export class Subject {
    constructor() {
        this.observers = []
    }

    add(observer) {
        throw new Error("Method add() must be implemented")
    }

    remove(observer) {
        throw new Error("Method remove() must be implemented")
    }

    notify() {
        throw new Error("Method notify() must be implemented")
    }
}