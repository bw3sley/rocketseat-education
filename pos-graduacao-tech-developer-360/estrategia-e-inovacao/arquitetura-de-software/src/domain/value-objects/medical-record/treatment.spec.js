import { describe, expect, it } from "vitest";

import { Treatment } from "./treatment.js";

describe("Treatment", () => {
    it("stores the received description", () => {
        const treatment = new Treatment("Physical therapy");

        expect(treatment.description).toBe("Physical therapy");
    });

    it("returns true when comparing equivalent treatments", () => {
        const treatment = new Treatment("Physical therapy");
        const otherTreatment = new Treatment("Physical therapy");

        expect(treatment.equals(otherTreatment)).toBe(true);
    });

    it("returns false when comparing different treatments", () => {
        const treatment = new Treatment("Physical therapy");
        const otherTreatment = new Treatment("Medication");

        expect(treatment.equals(otherTreatment)).toBe(false);
    });
});
