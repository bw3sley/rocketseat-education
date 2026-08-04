import { describe, expect, it } from "vitest";

import { Diagnosis } from "./diagnosis.js";

describe("Diagnosis", () => {
    it("stores the received description", () => {
        const diagnosis = new Diagnosis("Common cold");

        expect(diagnosis.description).toBe("Common cold");
    });

    it("returns true when comparing equivalent diagnoses", () => {
        const diagnosis = new Diagnosis("Common cold");
        const otherDiagnosis = new Diagnosis("Common cold");

        expect(diagnosis.equals(otherDiagnosis)).toBe(true);
    });

    it("returns false when comparing different diagnoses", () => {
        const diagnosis = new Diagnosis("Common cold");
        const otherDiagnosis = new Diagnosis("Flu");

        expect(diagnosis.equals(otherDiagnosis)).toBe(false);
    });
});
