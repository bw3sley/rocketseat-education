import { beforeEach, describe, expect, it } from "vitest";

import { ExamRepository } from "./exam-repository.js";
import { makeExam } from "../../tests/factories/make-exam.js";
import { makePatient } from "../../tests/factories/make-patient.js";

describe("ExamRepository", () => {
    let sut;

    beforeEach(() => {
        sut = new ExamRepository();
    });

    it("finds exams by patient id", () => {
        const firstPatient = makePatient({ id: 1, name: "Joao Silva" });
        const secondPatient = makePatient({ id: 2, name: "Maria Souza" });
        const first = makeExam({ id: 1, patient: firstPatient });
        const second = makeExam({
            id: 2,
            type: "X-Ray",
            date: new Date("2025-02-28T11:00:00.000Z"),
            local: "Clinic",
            patient: secondPatient,
        });

        sut.add(first.id, first);
        sut.add(second.id, second);

        expect(sut.findByPatientId(1)).toEqual([first]);
    });

    it("finds exams by type", () => {
        const patient = makePatient({ id: 1, name: "Joao Silva" });
        const first = makeExam({ id: 1, patient });
        const second = makeExam({
            id: 2,
            result: "High",
            date: new Date("2025-02-28T11:00:00.000Z"),
            local: "Clinic",
            patient,
        });
        const third = makeExam({
            id: 3,
            type: "X-Ray",
            date: new Date("2025-03-01T11:00:00.000Z"),
            local: "Clinic",
            responsible: "Dr. Bob",
            patient,
        });

        sut.add(first.id, first);
        sut.add(second.id, second);
        sut.add(third.id, third);

        expect(sut.findByType("Blood Test")).toEqual([first, second]);
    });

    it("finds exams by date", () => {
        const patient = makePatient({ id: 1, name: "Joao Silva" });
        const targetDate = new Date("2025-02-27T11:00:00.000Z");
        const first = makeExam({ id: 1, date: targetDate, patient });
        const second = makeExam({
            id: 2,
            type: "X-Ray",
            date: new Date("2025-02-28T11:00:00.000Z"),
            local: "Clinic",
            responsible: "Dr. Bob",
            patient,
        });

        sut.add(first.id, first);
        sut.add(second.id, second);

        expect(sut.findByDate(targetDate)).toEqual([first]);
    });
});
