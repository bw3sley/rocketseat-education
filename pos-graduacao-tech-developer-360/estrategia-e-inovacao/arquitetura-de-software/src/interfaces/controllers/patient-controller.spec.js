import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

import { PatientController } from "./patient-controller.js";
import { makePatient } from "../../tests/factories/make-patient.js";
import { makeFastifyApp } from "../../tests/factories/make-fastify-app.js";

describe("PatientController", () => {
    let app;
    let patient;
    let patientService;
    let sut;

    beforeEach(async () => {
        patient = makePatient();
        patientService = {
            addPatient: vi.fn().mockResolvedValue(patient),
            findAllPatients: vi.fn().mockResolvedValue([patient]),
            findPatientById: vi.fn().mockResolvedValue(patient),
            updatePatient: vi.fn().mockResolvedValue(patient),
            deletePatient: vi.fn().mockResolvedValue(patient),
            findPatientByName: vi.fn().mockResolvedValue([patient]),
            findPatientByBloodType: vi.fn().mockResolvedValue([patient]),
        };
        sut = new PatientController(patientService);
        app = await makeFastifyApp("/patients", sut.router);
    });

    afterEach(async () => {
        await app.close();
    });

    it("creates a patient and returns 201", async () => {
        const payload = { name: "Joao Silva" };
        const response = await request(app.server)
            .post("/patients")
            .send(payload)
            .expect(201);

        expect(patientService.addPatient).toHaveBeenCalledWith(payload);
        expect(response.body).toEqual(JSON.parse(JSON.stringify(patient)));
    });

    it("returns 400 when createPatient fails", async () => {
        patientService.addPatient.mockRejectedValue(new Error("Invalid patient"));
        const response = await request(app.server)
            .post("/patients")
            .send({})
            .expect(400);

        expect(response.body).toEqual({ error: "Invalid patient" });
    });

    it("returns all patients with status 200", async () => {
        const response = await request(app.server)
            .get("/patients")
            .expect(200);

        expect(response.body).toEqual([JSON.parse(JSON.stringify(patient))]);
    });

    it("returns 500 when getAllPatients fails", async () => {
        patientService.findAllPatients.mockRejectedValue(new Error("Database down"));
        const response = await request(app.server)
            .get("/patients")
            .expect(500);

        expect(response.body).toEqual({ error: "Database down" });
    });

    it("returns a patient by id with status 200", async () => {
        const response = await request(app.server)
            .get("/patients/1")
            .expect(200);

        expect(patientService.findPatientById).toHaveBeenCalledWith("1");
        expect(response.body).toEqual(JSON.parse(JSON.stringify(patient)));
    });

    it("returns 404 when patient is not found by id", async () => {
        patientService.findPatientById.mockResolvedValue(undefined);
        const response = await request(app.server)
            .get("/patients/1")
            .expect(404);

        expect(response.body).toEqual({ error: "Patient not found." });
    });

    it("returns 500 when getPatientById fails internally", async () => {
        patientService.findPatientById.mockRejectedValue(new Error("Database down"));
        const response = await request(app.server)
            .get("/patients/1")
            .expect(500);

        expect(response.body).toEqual({ error: "Database down" });
    });

    it("updates a patient and returns 200", async () => {
        const payload = { name: "Updated" };
        const response = await request(app.server)
            .put("/patients/1")
            .send(payload)
            .expect(200);

        expect(patientService.updatePatient).toHaveBeenCalledWith("1", payload);
        expect(response.body).toEqual(JSON.parse(JSON.stringify(patient)));
    });

    it("returns 400 when updatePatient fails", async () => {
        patientService.updatePatient.mockRejectedValue(new Error("Invalid update"));
        const response = await request(app.server)
            .put("/patients/1")
            .send({})
            .expect(400);

        expect(response.body).toEqual({ error: "Invalid update" });
    });

    it("deletes a patient and returns 200", async () => {
        const response = await request(app.server)
            .delete("/patients/1")
            .expect(200);

        expect(patientService.deletePatient).toHaveBeenCalledWith("1");
        expect(response.body).toEqual(JSON.parse(JSON.stringify(patient)));
    });

    it("returns 404 when deletePatient fails", async () => {
        patientService.deletePatient.mockRejectedValue(new Error("Patient not found."));
        const response = await request(app.server)
            .delete("/patients/1")
            .expect(404);

        expect(response.body).toEqual({ error: "Patient not found." });
    });

    it("returns patients by name with status 200", async () => {
        const response = await request(app.server)
            .get("/patients/search/name/Joao%20Silva")
            .expect(200);

        expect(response.body).toEqual([JSON.parse(JSON.stringify(patient))]);
    });

    it("returns 404 when no patients are found by name", async () => {
        patientService.findPatientByName.mockResolvedValue([]);
        const response = await request(app.server)
            .get("/patients/search/name/Unknown")
            .expect(404);

        expect(response.body).toEqual({ error: "No patients found with the given name." });
    });

    it("returns 500 when getPatientByName fails internally", async () => {
        patientService.findPatientByName.mockRejectedValue(new Error("Database down"));
        const response = await request(app.server)
            .get("/patients/search/name/Joao%20Silva")
            .expect(500);

        expect(response.body).toEqual({ error: "Database down" });
    });

    it("returns patients by blood type with status 200", async () => {
        const response = await request(app.server)
            .get("/patients/search/bloodType/O%2B")
            .expect(200);

        expect(response.body).toEqual([JSON.parse(JSON.stringify(patient))]);
    });

    it("returns 404 when no patients are found by blood type", async () => {
        patientService.findPatientByBloodType.mockResolvedValue([]);
        const response = await request(app.server)
            .get("/patients/search/bloodType/AB-")
            .expect(404);

        expect(response.body).toEqual({ error: "No patients found with the given blood type." });
    });

    it("returns 500 when getPatientByBloodType fails internally", async () => {
        patientService.findPatientByBloodType.mockRejectedValue(new Error("Database down"));
        const response = await request(app.server)
            .get("/patients/search/bloodType/O%2B")
            .expect(500);

        expect(response.body).toEqual({ error: "Database down" });
    });
});
