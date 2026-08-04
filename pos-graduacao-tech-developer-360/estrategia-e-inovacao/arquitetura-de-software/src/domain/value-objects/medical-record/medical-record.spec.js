import { describe, expect, it } from "vitest";

import { MedicalRecord } from "./medical-record.js";
import { Diagnosis } from "./diagnosis.js";
import { Medication } from "./medication.js";
import { Treatment } from "./treatment.js";

describe("MedicalRecord", () => {
    it("starts with empty collections", () => {
        const medicalRecord = new MedicalRecord();

        expect(medicalRecord.diagnosis).toEqual([]);
        expect(medicalRecord.treatments).toEqual([]);
        expect(medicalRecord.medicines).toEqual([]);
    });

    it("adds valid entries", () => {
        const medicalRecord = new MedicalRecord();
        const diagnosis = new Diagnosis("Common cold");
        const medication = new Medication("Paracetamol", "500mg");
        const treatment = new Treatment("Rest");

        medicalRecord.addDiagnosis(diagnosis);
        medicalRecord.addMedicine(medication);
        medicalRecord.addTreatment(treatment);

        expect(medicalRecord.diagnosis).toEqual([diagnosis]);
        expect(medicalRecord.medicines).toEqual([medication]);
        expect(medicalRecord.treatments).toEqual([treatment]);
    });

    it("rejects invalid diagnosis objects", () => {
        const medicalRecord = new MedicalRecord();

        expect(() => medicalRecord.addDiagnosis({})).toThrow("Invalid diagnosis object.");
    });

    it("rejects invalid medicine objects", () => {
        const medicalRecord = new MedicalRecord();

        expect(() => medicalRecord.addMedicine({})).toThrow("Invalid medicine object.");
    });

    it("rejects invalid treatment objects", () => {
        const medicalRecord = new MedicalRecord();

        expect(() => medicalRecord.addTreatment({})).toThrow("Invalid treatment object.");
    });

    it("returns true when comparing equivalent medical records", () => {
        const diagnosis = new Diagnosis("Common cold");
        const medication = new Medication("Paracetamol", "500mg");
        const treatment = new Treatment("Rest");

        const medicalRecord = new MedicalRecord();
        medicalRecord.addDiagnosis(diagnosis);
        medicalRecord.addMedicine(medication);
        medicalRecord.addTreatment(treatment);

        const otherMedicalRecord = new MedicalRecord();
        otherMedicalRecord.addDiagnosis(new Diagnosis("Common cold"));
        otherMedicalRecord.addMedicine(new Medication("Paracetamol", "500mg"));
        otherMedicalRecord.addTreatment(new Treatment("Rest"));

        expect(medicalRecord.equals(otherMedicalRecord)).toBe(true);
    });

    it("returns false when comparing different medical records", () => {
        const medicalRecord = new MedicalRecord();
        medicalRecord.addDiagnosis(new Diagnosis("Common cold"));

        const otherMedicalRecord = new MedicalRecord();
        otherMedicalRecord.addDiagnosis(new Diagnosis("Flu"));

        expect(medicalRecord.equals(otherMedicalRecord)).toBe(false);
    });
});
