export class Allergy {
    constructor(type) {
        this.type = type;
    }

    equals(other) {
        return this.type === other.type;
    }
}