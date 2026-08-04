import { describe, expect, it } from "vitest";

import { MedicalRecord } from "../value-objects/medical-record/medical-record.js";
import { makeAddress } from "../../tests/factories/make-address.js";
import { makeEmergencyContact } from "../../tests/factories/make-emergency-contact.js";
import { makePatient } from "../../tests/factories/make-patient.js";

describe("Patient", () => {
    it("stores the received properties and creates empty related collections", () => {
        const address = makeAddress();
        const emergencyContact = makeEmergencyContact();

        const patient = makePatient({
            identificationDocument: "123.456.789-00",
            address,
            email: "joao@email.com",
            emergencyContact,
        });

        expect(patient.id).toBe(1);
        expect(patient.identificationDocument).toBe("123.456.789-00");
        expect(patient.name).toBe("Joao Silva");
        expect(patient.birthDate).toBe("1990-01-01");
        expect(patient.gender).toBe("Masculino");
        expect(patient.bloodType).toBe("O+");
        expect(patient.address).toBe(address);
        expect(patient.phone).toBe("11911111111");
        expect(patient.email).toBe("joao@email.com");
        expect(patient.emergencyContact).toBe(emergencyContact);
        expect(patient.allergies).toEqual([]);
        expect(patient.exams).toEqual([]);
        expect(patient.appointments).toEqual([]);
        expect(patient.medicalRecord).toBeInstanceOf(MedicalRecord);
    });
});
