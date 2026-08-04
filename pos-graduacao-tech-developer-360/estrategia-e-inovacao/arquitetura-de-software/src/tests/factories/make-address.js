import { Address } from "../../domain/value-objects/address.js";

export function makeAddress(overrides = {}) {
    const {
        street = "Rua das Flores",
        number = "123",
        city = "Sao Paulo",
        state = "SP",
        zip = "01001000",
    } = overrides;

    return new Address(street, number, city, state, zip);
}
