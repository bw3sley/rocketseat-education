import { describe, expect, it } from "vitest";

import { makeAddress } from "../../tests/factories/make-address.js";

describe("Address", () => {
    it("stores the received properties", () => {
        const address = makeAddress();

        expect(address.street).toBe("Rua das Flores");
        expect(address.number).toBe("123");
        expect(address.city).toBe("Sao Paulo");
        expect(address.state).toBe("SP");
        expect(address.zip).toBe("01001000");
    });

    it("returns true when comparing equivalent addresses", () => {
        const address = makeAddress();
        const otherAddress = makeAddress();

        expect(address.equals(otherAddress)).toBe(true);
    });

    it("returns false when comparing different addresses", () => {
        const address = makeAddress();
        const otherAddress = makeAddress({ street: "Rua B" });

        expect(address.equals(otherAddress)).toBe(false);
    });
});
