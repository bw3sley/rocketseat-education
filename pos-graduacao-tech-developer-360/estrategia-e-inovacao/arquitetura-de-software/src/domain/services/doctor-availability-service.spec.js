import { beforeEach, describe, expect, it } from "vitest";

import { DoctorAvailabilityService } from "./doctor-availability-service.js";
import { DoctorWorkingHoursService } from "./doctor-working-hours-service.js";
import { WorkingHours } from "../value-objects/working-hours.js";
import { AppointmentRepository } from "../../infrastructure/persistence/appointment-repository.js";
import { DoctorRepository } from "../../infrastructure/persistence/doctor-repository.js";
import { makeAppointment } from "../../tests/factories/make-appointment.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";

describe("DoctorAvailabilityService", () => {
    let appointmentRepository;
    let doctorRepository;
    let doctorWorkingHoursService;
    let sut;

    beforeEach(() => {
        appointmentRepository = new AppointmentRepository();
        doctorRepository = new DoctorRepository();
        doctorWorkingHoursService = new DoctorWorkingHoursService(doctorRepository);
        sut = new DoctorAvailabilityService(
            appointmentRepository,
            null,
            doctorWorkingHoursService,
        );
    });

    it("returns true when the doctor is free and inside working hours", () => {
        const doctor = makeDoctor({
            workingHours: new WorkingHours([{ day: "Friday", timeSlot: "08:00-12:00" }]),
        });

        doctorRepository.add(doctor.id, doctor);

        expect(sut.isDoctorAvailable(doctor.id, new Date("2025-03-07T10:30:00"))).toBe(true);
    });

    it("fails when doctor id or date is missing", () => {
        expect(() => sut.isDoctorAvailable(null, new Date("2025-03-07T10:30:00"))).toThrow("Invalid doctor ID or date.");
        expect(() => sut.isDoctorAvailable(1, null)).toThrow("Invalid doctor ID or date.");
    });

    it("fails when the date is invalid", () => {
        expect(() => sut.isDoctorAvailable(1, "invalid date")).toThrow("Invalid date.");
    });

    it("fails when the doctor already has an appointment at the same time", () => {
        const doctor = makeDoctor({
            workingHours: new WorkingHours([{ day: "Friday", timeSlot: "08:00-12:00" }]),
        });
        const appointmentDate = new Date("2025-03-07T10:30:00");

        doctorRepository.add(doctor.id, doctor);
        const appointment = makeAppointment({ doctor, date: appointmentDate });
        appointmentRepository.add(appointment.id, appointment);

        expect(() => sut.isDoctorAvailable(doctor.id, appointmentDate)).toThrow(
            "Doctor is not available at the specified date and time.",
        );
    });

    it("fails when the date is outside working hours", () => {
        const doctor = makeDoctor({
            workingHours: new WorkingHours([{ day: "Friday", timeSlot: "08:00-12:00" }]),
        });

        doctorRepository.add(doctor.id, doctor);

        expect(() => sut.isDoctorAvailable(doctor.id, new Date("2025-03-07T13:30:00"))).toThrow(
            "Doctor is not available at the specified date and time.",
        );
    });

    it("fails when the doctor does not exist", () => {
        expect(() => sut.isDoctorAvailable(1, new Date("2025-03-07T10:30:00"))).toThrow("Doctor not found.");
    });
});
