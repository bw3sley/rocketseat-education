import { describe, expect, it } from "vitest";

import { makeAppointment } from "../../tests/factories/make-appointment.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";
import { makePatient } from "../../tests/factories/make-patient.js";

describe("Appointment", () => {
    it("stores the received properties", () => {
        const doctor = makeDoctor({ rcm: "12345" });
        const patient = makePatient({ identificationDocument: "123.456.789-00", email: "joao@email.com" });
        const date = new Date("2025-03-07T12:00:00.000Z");

        const appointment = makeAppointment({ date, doctor, patient });

        expect(appointment.id).toBe(1);
        expect(appointment.date).toBe(date);
        expect(appointment.doctor).toBe(doctor);
        expect(appointment.patient).toBe(patient);
        expect(appointment.reason).toBe("Checkup");
        expect(appointment.status).toBe("Scheduled");
        expect(appointment.notes).toBe("Regular checkup");
    });

    it("returns true when another appointment is at the same time", () => {
        const sharedDate = new Date("2025-03-07T12:00:00.000Z");

        const appointment = makeAppointment({ date: sharedDate, doctor: {}, patient: {}, notes: "A" });
        const otherAppointment = makeAppointment({
            id: 2,
            date: new Date("2025-03-07T12:00:00.000Z"),
            doctor: {},
            patient: {},
            reason: "Follow-up",
            notes: "B",
        });

        expect(appointment.hasConflict(otherAppointment)).toBe(true);
    });

    it("returns false when another appointment is at a different time", () => {
        const appointment = makeAppointment({ doctor: {}, patient: {}, notes: "A" });
        const otherAppointment = makeAppointment({
            id: 2,
            date: new Date("2025-03-07T13:00:00.000Z"),
            doctor: {},
            patient: {},
            reason: "Follow-up",
            notes: "B",
        });

        expect(appointment.hasConflict(otherAppointment)).toBe(false);
    });
});
