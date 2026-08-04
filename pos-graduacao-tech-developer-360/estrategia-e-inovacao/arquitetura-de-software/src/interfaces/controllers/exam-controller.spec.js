import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

import { ExamController } from "./exam-controller.js";
import { makeExam } from "../../tests/factories/make-exam.js";
import { makeFastifyApp } from "../../tests/factories/make-fastify-app.js";

describe("ExamController", () => {
    let app;
    let exam;
    let examService;
    let sut;

    beforeEach(async () => {
        exam = makeExam();
        examService = {
            scheduleExam: vi.fn().mockResolvedValue(exam),
            findExamById: vi.fn().mockResolvedValue(exam),
            findAllExams: vi.fn().mockResolvedValue([exam]),
            updateExam: vi.fn().mockResolvedValue(exam),
            deleteExam: vi.fn().mockResolvedValue(exam),
            findExamsByPatientId: vi.fn().mockResolvedValue([exam]),
            findExamsByType: vi.fn().mockResolvedValue([exam]),
            findExamsByDate: vi.fn().mockResolvedValue([exam]),
        };
        sut = new ExamController(examService);
        app = await makeFastifyApp("/exams", sut.router);
    });

    afterEach(async () => {
        await app.close();
    });

    it("schedules an exam and returns 201", async () => {
        const payload = { id: 1 };
        const response = await request(app.server)
            .post("/exams")
            .send(payload)
            .expect(201);

        expect(examService.scheduleExam).toHaveBeenCalledWith(payload);
        expect(response.body).toEqual(JSON.parse(JSON.stringify(exam)));
    });

    it("returns 400 when scheduleExam fails", async () => {
        examService.scheduleExam.mockRejectedValue(new Error("Invalid exam"));
        const response = await request(app.server)
            .post("/exams")
            .send({})
            .expect(400);

        expect(response.body).toEqual({ error: "Invalid exam" });
    });

    it("returns an exam by id with status 200", async () => {
        const response = await request(app.server)
            .get("/exams/1")
            .expect(200);

        expect(examService.findExamById).toHaveBeenCalledWith("1");
        expect(response.body).toEqual(JSON.parse(JSON.stringify(exam)));
    });

    it("returns 404 when getExamById fails", async () => {
        examService.findExamById.mockRejectedValue(new Error("Exam not found."));
        const response = await request(app.server)
            .get("/exams/1")
            .expect(404);

        expect(response.body).toEqual({ error: "Exam not found." });
    });

    it("returns all exams with status 200", async () => {
        const response = await request(app.server)
            .get("/exams")
            .expect(200);

        expect(response.body).toEqual([JSON.parse(JSON.stringify(exam))]);
    });

    it("returns 500 when getAllExams fails", async () => {
        examService.findAllExams.mockRejectedValue(new Error("Database down"));
        const response = await request(app.server)
            .get("/exams")
            .expect(500);

        expect(response.body).toEqual({ error: "Database down" });
    });

    it("updates an exam and returns 200", async () => {
        const payload = { result: "Updated" };
        const response = await request(app.server)
            .put("/exams/1")
            .send(payload)
            .expect(200);

        expect(examService.updateExam).toHaveBeenCalledWith("1", payload);
        expect(response.body).toEqual(JSON.parse(JSON.stringify(exam)));
    });

    it("returns 400 when updateExam fails", async () => {
        examService.updateExam.mockRejectedValue(new Error("Invalid update"));
        const response = await request(app.server)
            .put("/exams/1")
            .send({})
            .expect(400);

        expect(response.body).toEqual({ error: "Invalid update" });
    });

    it("deletes an exam and returns 200", async () => {
        const response = await request(app.server)
            .delete("/exams/1")
            .expect(200);

        expect(examService.deleteExam).toHaveBeenCalledWith("1");
        expect(response.body).toEqual(JSON.parse(JSON.stringify(exam)));
    });

    it("returns 404 when deleteExam fails", async () => {
        examService.deleteExam.mockRejectedValue(new Error("Exam not found."));
        const response = await request(app.server)
            .delete("/exams/1")
            .expect(404);

        expect(response.body).toEqual({ error: "Exam not found." });
    });

    it("returns exams by patient id with status 200", async () => {
        const response = await request(app.server)
            .get("/exams/patient/1")
            .expect(200);

        expect(examService.findExamsByPatientId).toHaveBeenCalledWith("1");
        expect(response.body).toEqual([JSON.parse(JSON.stringify(exam))]);
    });

    it("returns 404 when getExamsByPatientId fails", async () => {
        examService.findExamsByPatientId.mockRejectedValue(new Error("Patient not found."));
        const response = await request(app.server)
            .get("/exams/patient/1")
            .expect(404);

        expect(response.body).toEqual({ error: "Patient not found." });
    });

    it("returns exams by type with status 200", async () => {
        const response = await request(app.server)
            .get("/exams/type/Blood%20Test")
            .expect(200);

        expect(examService.findExamsByType).toHaveBeenCalledWith("Blood Test");
        expect(response.body).toEqual([JSON.parse(JSON.stringify(exam))]);
    });

    it("returns 404 when getExamsByType fails", async () => {
        examService.findExamsByType.mockRejectedValue(new Error("Type not found."));
        const response = await request(app.server)
            .get("/exams/type/Blood%20Test")
            .expect(404);

        expect(response.body).toEqual({ error: "Type not found." });
    });

    it("returns exams by date with status 200", async () => {
        const response = await request(app.server)
            .get("/exams/date/2025-02-27")
            .expect(200);

        expect(examService.findExamsByDate).toHaveBeenCalledWith("2025-02-27");
        expect(response.body).toEqual([JSON.parse(JSON.stringify(exam))]);
    });

    it("returns 404 when getExamsByDate fails", async () => {
        examService.findExamsByDate.mockRejectedValue(new Error("Date not found."));
        const response = await request(app.server)
            .get("/exams/date/2025-02-27")
            .expect(404);

        expect(response.body).toEqual({ error: "Date not found." });
    });
});
