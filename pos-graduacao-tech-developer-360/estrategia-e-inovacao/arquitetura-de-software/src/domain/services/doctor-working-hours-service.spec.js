import { beforeEach, describe, expect, it } from "vitest";

import { DoctorWorkingHoursService } from "./doctor-working-hours-service.js";
import { WorkingHours } from "../value-objects/working-hours.js";
import { DoctorRepository } from "../../infrastructure/persistence/doctor-repository.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";

describe("DoctorWorkingHoursService", () => {
    let repository;
    let sut;

    beforeEach(() => {
        repository = new DoctorRepository();
        sut = new DoctorWorkingHoursService(repository);
    });

    it("adds working hours to an existing doctor", () => {
        const doctor = makeDoctor({ workingHours: new WorkingHours() });

        repository.add(doctor.id, doctor);

        const updatedDoctor = sut.addWorkingHours(doctor.id, "Friday", "08:00-12:00");

        expect(updatedDoctor.workingHours.hours).toEqual([{ day: "Friday", timeSlot: "08:00-12:00" }]);
    });

    it("fails when adding duplicate working hours", () => {
        const doctor = makeDoctor({
            workingHours: new WorkingHours([{ day: "Friday", timeSlot: "08:00-12:00" }]),
        });

        repository.add(doctor.id, doctor);

        expect(() => sut.addWorkingHours(doctor.id, "Friday", "08:00-12:00")).toThrow("Working hours already exist.");
    });

    it("removes working hours from an existing doctor", () => {
        const doctor = makeDoctor({
            workingHours: new WorkingHours([
                { day: "Friday", timeSlot: "08:00-12:00" },
                { day: "Friday", timeSlot: "13:00-17:00" },
            ]),
        });

        repository.add(doctor.id, doctor);

        const updatedDoctor = sut.removeWorkingHours(doctor.id, "Friday", "13:00-17:00");

        expect(updatedDoctor.workingHours.hours).toEqual([{ day: "Friday", timeSlot: "08:00-12:00" }]);
    });

    it("lists the doctor working hours", () => {
        const hours = [{ day: "Friday", timeSlot: "08:00-12:00" }];
        const doctor = makeDoctor({ workingHours: new WorkingHours(hours) });

        repository.add(doctor.id, doctor);

        expect(sut.listWorkingHours(doctor.id)).toEqual(hours);
    });

    it("returns the doctor working hours object", () => {
        const workingHours = new WorkingHours([{ day: "Friday", timeSlot: "08:00-12:00" }]);
        const doctor = makeDoctor({ workingHours });

        repository.add(doctor.id, doctor);

        expect(sut.getWorkingHours(doctor.id)).toBe(workingHours);
    });

    it("returns true when a date is inside the doctor working hours", () => {
        const workingHours = new WorkingHours([{ day: "Friday", timeSlot: "08:00-12:00" }]);

        expect(sut.isWithinWorkingHours(workingHours, new Date("2025-03-07T10:30:00"))).toBe(true);
    });

    it("returns false when a date is outside the doctor working hours", () => {
        const workingHours = new WorkingHours([{ day: "Friday", timeSlot: "08:00-12:00" }]);

        expect(sut.isWithinWorkingHours(workingHours, new Date("2025-03-07T13:30:00"))).toBe(false);
    });

    it("fails when the doctor does not exist", () => {
        expect(() => sut.addWorkingHours(1, "Friday", "08:00-12:00")).toThrow("Doctor not found.");
        expect(() => sut.removeWorkingHours(1, "Friday", "08:00-12:00")).toThrow("Doctor not found.");
        expect(() => sut.listWorkingHours(1)).toThrow("Doctor not found.");
        expect(() => sut.getWorkingHours(1)).toThrow("Doctor not found.");
    });
});
