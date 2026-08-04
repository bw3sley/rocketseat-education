import { EmergencyContact } from "../../domain/value-objects/emergency-contact.js";

export function makeEmergencyContact(overrides = {}) {
    const {
        name = "Maria",
        phone = "11999999999",
    } = overrides;

    return new EmergencyContact(name, phone);
}
