export class Address {
    constructor(street, number, city, state, zip) {
        this.street = street;
        this.number = number;
        this.city = city;
        this.state = state;
        this.zip = zip;
    }

    equals(other) {
        return this.street === other.street &&
               this.number === other.number &&
               this.city === other.city &&
               this.state === other.state &&
               this.zip === other.zip;
    }
}