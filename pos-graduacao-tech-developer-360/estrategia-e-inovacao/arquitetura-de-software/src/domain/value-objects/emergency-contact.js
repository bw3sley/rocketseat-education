export class EmergencyContact {
    constructor(name, phone) {
        this.name = name;
        this.phone = phone;
    }

    equals(other) {
        return this.name === other.name && this.phone === other.phone;
    }
}