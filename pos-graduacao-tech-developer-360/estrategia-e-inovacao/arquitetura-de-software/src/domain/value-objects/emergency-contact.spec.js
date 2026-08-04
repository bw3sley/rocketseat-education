import { describe, expect, it } from "vitest";

import { makeEmergencyContact } from "../../tests/factories/make-emergency-contact.js";

describe("EmergencyContact", () => {
    it("stores the received properties", () => {
        const contact = makeEmergencyContact();

        expect(contact.name).toBe("Maria");
        expect(contact.phone).toBe("11999999999");
    });

    it("returns true when comparing equivalent contacts", () => {
        const contact = makeEmergencyContact();
        const otherContact = makeEmergencyContact();

        expect(contact.equals(otherContact)).toBe(true);
    });

    it("returns false when comparing different contacts", () => {
        const contact = makeEmergencyContact();
        const otherContact = makeEmergencyContact({ name: "Joao" });

        expect(contact.equals(otherContact)).toBe(false);
    });
});
