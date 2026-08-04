import { beforeEach, describe, expect, it } from "vitest";

import { AppointmentRepository } from "./appointment-repository.js";
import { makeAppointment } from "../../tests/factories/make-appointment.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";
import { makePatient } from "../../tests/factories/make-patient.js";

describe("AppointmentRepository", () => {
    let sut;

    beforeEach(() => {
        sut = new AppointmentRepository();
    });

    it("finds appointments by patient id", () => {
        const firstPatient = makePatient({ id: 1, name: "Joao Silva" });
        const secondPatient = makePatient({ id: 2, name: "Maria Souza" });
        const doctor = makeDoctor({ id: 1, rcm: "rcm-1" });
        const first = makeAppointment({ id: 1, doctor, patient: firstPatient, notes: "A" });
        const second = makeAppointment({
            id: 2,
            date: new Date("2025-03-07T13:00:00.000Z"),
            doctor,
            patient: secondPatient,
            reason: "Follow-up",
            notes: "B",
        });

        sut.add(first.id, first);
        sut.add(second.id, second);

        expect(sut.findByPatientId(1)).toEqual([first]);
    });

    it("finds appointments by doctor id", () => {
        const patient = makePatient({ id: 1, name: "Joao Silva" });
        const firstDoctor = makeDoctor({ id: 1, rcm: "rcm-1" });
        const secondDoctor = makeDoctor({ id: 2, rcm: "rcm-2", name: "Dr. Jones" });
        const first = makeAppointment({ id: 1, doctor: firstDoctor, patient, notes: "A" });
        const second = makeAppointment({
            id: 2,
            date: new Date("2025-03-07T13:00:00.000Z"),
            doctor: secondDoctor,
            patient,
            reason: "Follow-up",
            notes: "B",
        });

        sut.add(first.id, first);
        sut.add(second.id, second);

        expect(sut.findByDoctorId(1)).toEqual([first]);
    });

    it("finds appointments by status", () => {
        const patient = makePatient({ id: 1, name: "Joao Silva" });
        const doctor = makeDoctor({ id: 1, rcm: "rcm-1" });
        const first = makeAppointment({ id: 1, doctor, patient, notes: "A" });
        const second = makeAppointment({
            id: 2,
            date: new Date("2025-03-07T13:00:00.000Z"),
            doctor,
            patient,
            reason: "Follow-up",
            status: "Completed",
            notes: "B",
        });

        sut.add(first.id, first);
        sut.add(second.id, second);

        expect(sut.findByStatus("Scheduled")).toEqual([first]);
    });
});
