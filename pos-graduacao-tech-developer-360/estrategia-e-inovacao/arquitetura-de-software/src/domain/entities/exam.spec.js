import { describe, expect, it } from "vitest";

import { makeExam } from "../../tests/factories/make-exam.js";
import { makePatient } from "../../tests/factories/make-patient.js";

describe("Exam", () => {
    it("stores the received properties", () => {
        const patient = makePatient({ identificationDocument: "123.456.789-00", email: "joao@email.com" });
        const date = new Date("2025-02-27T11:00:00.000Z");

        const exam = makeExam({ date, patient });

        expect(exam.id).toBe(1);
        expect(exam.type).toBe("Blood Test");
        expect(exam.result).toBe("Normal");
        expect(exam.date).toBe(date);
        expect(exam.local).toBe("Lab");
        expect(exam.responsible).toBe("Dr. Ana");
        expect(exam.patient).toBe(patient);
    });
});
