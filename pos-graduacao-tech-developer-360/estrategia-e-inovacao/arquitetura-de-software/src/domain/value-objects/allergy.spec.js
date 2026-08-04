import { describe, expect, it } from "vitest";

import { Allergy } from "./allergy.js";

describe("Allergy", () => {
    it("stores the received type", () => {
        const allergy = new Allergy("Peanut");

        expect(allergy.type).toBe("Peanut");
    });

    it("returns true when comparing equivalent allergies", () => {
        const allergy = new Allergy("Peanut");
        const otherAllergy = new Allergy("Peanut");

        expect(allergy.equals(otherAllergy)).toBe(true);
    });

    it("returns false when comparing different allergies", () => {
        const allergy = new Allergy("Peanut");
        const otherAllergy = new Allergy("Dust");

        expect(allergy.equals(otherAllergy)).toBe(false);
    });
});
