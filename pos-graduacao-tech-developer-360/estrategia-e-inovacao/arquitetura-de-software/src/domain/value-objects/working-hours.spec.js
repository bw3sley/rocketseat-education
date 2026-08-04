import { describe, expect, it } from "vitest";

import { WorkingHours } from "./working-hours.js";

describe("WorkingHours", () => {
    it("stores the received hour slots", () => {
        const hours = [{ day: "monday", time_slot: "08:00-12:00" }];
        const workingHours = new WorkingHours(hours);

        expect(workingHours.hours).toEqual(hours);
    });

    it("returns true when comparing equivalent hour slots", () => {
        const hours = [{ day: "monday", time_slot: "08:00-12:00" }];
        const workingHours = new WorkingHours(hours);
        const otherWorkingHours = new WorkingHours([{ day: "monday", time_slot: "08:00-12:00" }]);

        expect(workingHours.equals(otherWorkingHours)).toBe(true);
    });

    it("returns false when the amount of hour slots is different", () => {
        const workingHours = new WorkingHours([{ day: "monday", time_slot: "08:00-12:00" }]);
        const otherWorkingHours = new WorkingHours([]);

        expect(workingHours.equals(otherWorkingHours)).toBe(false);
    });

    it("returns false when any hour slot is different", () => {
        const workingHours = new WorkingHours([{ day: "monday", time_slot: "08:00-12:00" }]);
        const otherWorkingHours = new WorkingHours([{ day: "monday", time_slot: "13:00-17:00" }]);

        expect(workingHours.equals(otherWorkingHours)).toBe(false);
    });
});
