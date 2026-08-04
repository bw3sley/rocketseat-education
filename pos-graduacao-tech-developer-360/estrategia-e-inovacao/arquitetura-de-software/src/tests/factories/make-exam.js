import { Exam } from "../../domain/entities/exam.js";
import { makePatient } from "./make-patient.js";

export function makeExam(overrides = {}) {
    const {
        id = 1,
        type = "Blood Test",
        result = "Normal",
        date = new Date("2025-02-27T11:00:00.000Z"),
        local = "Lab",
        responsible = "Dr. Ana",
        patient = makePatient(),
    } = overrides;

    return new Exam(id, type, result, date, local, responsible, patient);
}
