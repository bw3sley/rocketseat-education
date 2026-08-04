import { beforeEach, describe, expect, it } from "vitest";

import { PatientService } from "./patient-service.js";
import { PatientRepository } from "../../infrastructure/persistence/patient-repository.js";
import { Allergy } from "../value-objects/allergy.js";
import { Diagnosis } from "../value-objects/medical-record/diagnosis.js";
import { Medication } from "../value-objects/medical-record/medication.js";
import { Treatment } from "../value-objects/medical-record/treatment.js";
import { makeAddress } from "../../tests/factories/make-address.js";
import { makeEmergencyContact } from "../../tests/factories/make-emergency-contact.js";
import { makePatient } from "../../tests/factories/make-patient.js";

function makePatientPayload(overrides = {}) {
    return {
        id: 1,
        identificationDocument: "123.456.789-00",
        name: "Joao Silva",
        birthDate: "1990-01-01",
        gender: "Masculino",
        bloodType: "O+",
        address: makeAddress(),
        phone: "11911111111",
        email: "joao@email.com",
        emergencyContact: makeEmergencyContact(),
        ...overrides,
    };
}

describe("PatientService", () => {
    let repository;
    let sut;

    beforeEach(() => {
        repository = new PatientRepository();
        sut = new PatientService(repository);
    });

    it("creates and stores a patient", () => {
        const patient = sut.addPatient(makePatientPayload());

        expect(patient.name).toBe("Joao Silva");
        expect(repository.findById(patient.id)).toBe(patient);
    });

    it("finds a patient by id", () => {
        const patient = makePatient();

        repository.add(patient.id, patient);

        expect(sut.findPatientById(patient.id)).toBe(patient);
    });

    it("lists all patients", () => {
        const first = makePatient({ id: 1, name: "Joao Silva" });
        const second = makePatient({ id: 2, name: "Maria Souza" });

        repository.add(first.id, first);
        repository.add(second.id, second);

        expect(sut.findAllPatients()).toEqual([first, second]);
    });

    it("finds patients by name", () => {
        const first = makePatient({ id: 1, name: "Joao Silva" });
        const second = makePatient({ id: 2, name: "Maria Souza" });

        repository.add(first.id, first);
        repository.add(second.id, second);

        expect(sut.findPatientByName("Joao Silva")).toEqual([first]);
    });

    it("finds patients by blood type", () => {
        const first = makePatient({ id: 1, bloodType: "O+" });
        const second = makePatient({ id: 2, bloodType: "O+" });
        const third = makePatient({ id: 3, bloodType: "A+" });

        repository.add(first.id, first);
        repository.add(second.id, second);
        repository.add(third.id, third);

        expect(sut.findPatientByBloodType("O+")).toEqual([first, second]);
    });

    it("updates an existing patient", () => {
        const patient = makePatient();

        repository.add(patient.id, patient);

        const updatedPatient = sut.updatePatient(patient.id, { name: "Joao Atualizado" });

        expect(updatedPatient.name).toBe("Joao Atualizado");
        expect(repository.findById(patient.id).name).toBe("Joao Atualizado");
    });

    it("fails to update a missing patient", () => {
        expect(() => sut.updatePatient(1, { name: "Joao Atualizado" })).toThrow("Patient not found.");
    });

    it("deletes an existing patient", () => {
        const patient = makePatient();

        repository.add(patient.id, patient);

        const deletedPatient = sut.deletePatient(patient.id);

        expect(deletedPatient).toBe(patient);
        expect(repository.findById(patient.id)).toBeUndefined();
    });

    it("fails to delete a missing patient", () => {
        expect(() => sut.deletePatient(1)).toThrow("Patient not found.");
    });

    it("adds a valid allergy to the patient", () => {
        const patient = makePatient();
        const allergy = new Allergy("Peanut");

        repository.add(patient.id, patient);

        const updatedPatient = sut.addPatientAllergy(patient.id, allergy);

        expect(updatedPatient.allergies).toEqual([allergy]);
    });

    it("does not duplicate an equivalent allergy", () => {
        const patient = makePatient();
        const allergy = new Allergy("Peanut");

        patient.allergies.push(allergy);
        repository.add(patient.id, patient);

        const updatedPatient = sut.addPatientAllergy(patient.id, new Allergy("Peanut"));

        expect(updatedPatient.allergies).toHaveLength(1);
    });

    it("fails when adding an invalid allergy object", () => {
        const patient = makePatient();

        repository.add(patient.id, patient);

        expect(() => sut.addPatientAllergy(patient.id, {})).toThrow("Invalid allergy object.");
    });

    it("fails when adding an allergy to a missing patient", () => {
        expect(() => sut.addPatientAllergy(1, new Allergy("Peanut"))).toThrow("Patient not found.");
    });

    it("adds a diagnosis to the patient medical record", () => {
        const patient = makePatient();
        const diagnosis = new Diagnosis("Common cold");

        repository.add(patient.id, patient);

        const updatedPatient = sut.addPatientDiagnosis(patient.id, diagnosis);

        expect(updatedPatient.medicalRecord.diagnosis).toEqual([diagnosis]);
    });

    it("adds a medication to the patient medical record", () => {
        const patient = makePatient();
        const medication = new Medication("Paracetamol", "500mg");

        repository.add(patient.id, patient);

        const updatedPatient = sut.addPatientMedication(patient.id, medication);

        expect(updatedPatient.medicalRecord.medicines).toEqual([medication]);
    });

    it("adds a treatment to the patient medical record", () => {
        const patient = makePatient();
        const treatment = new Treatment("Rest");

        repository.add(patient.id, patient);

        const updatedPatient = sut.addPatientTreatment(patient.id, treatment);

        expect(updatedPatient.medicalRecord.treatments).toEqual([treatment]);
    });

    it("fails when adding a diagnosis to a missing patient", () => {
        expect(() => sut.addPatientDiagnosis(1, new Diagnosis("Common cold"))).toThrow("Patient not found.");
    });

    it("fails when adding a medication to a missing patient", () => {
        expect(() => sut.addPatientMedication(1, new Medication("Paracetamol", "500mg"))).toThrow("Patient not found.");
    });

    it("fails when adding a treatment to a missing patient", () => {
        expect(() => sut.addPatientTreatment(1, new Treatment("Rest"))).toThrow("Patient not found.");
    });
});
