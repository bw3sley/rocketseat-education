import { Appointment } from "../../domain/entities/appointment.js";
import { makeDoctor } from "./make-doctor.js";
import { makePatient } from "./make-patient.js";

export function makeAppointment(overrides = {}) {
    const {
        id = 1,
        date = new Date("2025-03-07T12:00:00.000Z"),
        doctor = makeDoctor(),
        patient = makePatient(),
        reason = "Checkup",
        status = "Scheduled",
        notes = "Regular checkup",
    } = overrides;

    return new Appointment(id, date, doctor, patient, reason, status, notes);
}
