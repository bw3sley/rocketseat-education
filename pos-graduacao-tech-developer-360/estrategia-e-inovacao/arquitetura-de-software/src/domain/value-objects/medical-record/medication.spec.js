import { describe, expect, it } from "vitest";

import { Medication } from "./medication.js";

describe("Medication", () => {
    it("stores the received properties", () => {
        const medication = new Medication("Paracetamol", "500mg");

        expect(medication.name).toBe("Paracetamol");
        expect(medication.dosage).toBe("500mg");
    });

    it("returns true when comparing equivalent medications", () => {
        const medication = new Medication("Paracetamol", "500mg");
        const otherMedication = new Medication("Paracetamol", "500mg");

        expect(medication.equals(otherMedication)).toBe(true);
    });

    it("returns false when comparing different medications", () => {
        const medication = new Medication("Paracetamol", "500mg");
        const otherMedication = new Medication("Ibuprofen", "500mg");

        expect(medication.equals(otherMedication)).toBe(false);
    });
});
