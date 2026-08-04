import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

import { AppointmentController } from "./appointment-controller.js";
import { makeAppointment } from "../../tests/factories/make-appointment.js";
import { makeFastifyApp } from "../../tests/factories/make-fastify-app.js";

describe("AppointmentController", () => {
    let app;
    let appointment;
    let appointmentService;
    let sut;

    beforeEach(async () => {
        appointment = makeAppointment();
        appointmentService = {
            execute: vi.fn().mockResolvedValue(appointment),
            findById: vi.fn().mockResolvedValue(appointment),
            findAll: vi.fn().mockResolvedValue([appointment]),
        };
        sut = new AppointmentController(appointmentService);
        app = await makeFastifyApp("/appointments", sut.router);
    });

    afterEach(async () => {
        await app.close();
    });

    it("schedules an appointment and returns 201", async () => {
        const payload = { id: 1 };
        const response = await request(app.server)
            .post("/appointments")
            .send(payload)
            .expect(201);

        expect(appointmentService.execute).toHaveBeenCalledWith(payload);
        expect(response.body).toEqual(JSON.parse(JSON.stringify(appointment)));
    });

    it("returns 400 when scheduleAppointment fails", async () => {
        appointmentService.execute.mockRejectedValue(new Error("Invalid appointment"));
        const response = await request(app.server)
            .post("/appointments")
            .send({})
            .expect(400);

        expect(response.body).toEqual({ error: "Invalid appointment" });
    });

    it("returns an appointment by id with status 200", async () => {
        const response = await request(app.server)
            .get("/appointments/1")
            .expect(200);

        expect(appointmentService.findById).toHaveBeenCalledWith("1");
        expect(response.body).toEqual(JSON.parse(JSON.stringify(appointment)));
    });

    it("returns 404 when getAppointmentById fails", async () => {
        appointmentService.findById.mockRejectedValue(new Error("Appointment not found."));
        const response = await request(app.server)
            .get("/appointments/1")
            .expect(404);

        expect(response.body).toEqual({ error: "Appointment not found." });
    });

    it("returns all appointments with status 200", async () => {
        const response = await request(app.server)
            .get("/appointments")
            .expect(200);

        expect(response.body).toEqual([JSON.parse(JSON.stringify(appointment))]);
    });

    it("returns 500 when getAllAppointments fails", async () => {
        appointmentService.findAll.mockRejectedValue(new Error("Database down"));
        const response = await request(app.server)
            .get("/appointments")
            .expect(500);

        expect(response.body).toEqual({ error: "Database down" });
    });
});
