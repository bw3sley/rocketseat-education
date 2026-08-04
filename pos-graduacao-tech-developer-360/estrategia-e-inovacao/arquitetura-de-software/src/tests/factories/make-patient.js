import { Patient } from "../../domain/entities/patient.js";
import { makeAddress } from "./make-address.js";
import { makeEmergencyContact } from "./make-emergency-contact.js";

export function makePatient(overrides = {}) {
    const {
        id = 1,
        identificationDocument = `doc-${id}`,
        name = "Joao Silva",
        birthDate = "1990-01-01",
        gender = "Masculino",
        bloodType = "O+",
        address = makeAddress(),
        phone = "11911111111",
        email = `${name.toLowerCase().replace(/\s+/g, ".")}@email.com`,
        emergencyContact = makeEmergencyContact(),
    } = overrides;

    return new Patient(
        id,
        identificationDocument,
        name,
        birthDate,
        gender,
        bloodType,
        address,
        phone,
        email,
        emergencyContact,
    );
}
