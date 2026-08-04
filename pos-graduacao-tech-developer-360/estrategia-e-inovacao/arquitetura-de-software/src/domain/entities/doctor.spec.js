import { describe, expect, it } from "vitest";

import { WorkingHours } from "../value-objects/working-hours.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";

describe("Doctor", () => {
    it("stores the received properties", () => {
        const workingHours = new WorkingHours([{ day: "monday", time_slot: "08:00-12:00" }]);

        const doctor = makeDoctor({ rcm: "12345", workingHours });

        expect(doctor.id).toBe(1);
        expect(doctor.rcm).toBe("12345");
        expect(doctor.name).toBe("Dr. Smith");
        expect(doctor.specialties).toEqual(["Cardiology"]);
        expect(doctor.phone).toBe("11999999999");
        expect(doctor.workingHours).toBe(workingHours);
    });

    it("creates default working hours when none are provided", () => {
        const doctor = makeDoctor({ rcm: "12345" });

        expect(doctor.workingHours).toBeInstanceOf(WorkingHours);
        expect(doctor.workingHours.hours).toEqual([]);
    });
});
