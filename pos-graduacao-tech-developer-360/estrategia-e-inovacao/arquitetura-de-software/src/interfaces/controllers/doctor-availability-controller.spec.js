import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import request from "supertest";

import { DoctorAvailabilityController } from "./doctor-availability-controller.js";
import { makeFastifyApp } from "../../tests/factories/make-fastify-app.js";

describe("DoctorAvailabilityController", () => {
    let app;
    let doctorAvailabilityService;
    let sut;

    beforeEach(async () => {
        doctorAvailabilityService = {
            isDoctorAvailable: vi.fn().mockReturnValue(true),
        };
        sut = new DoctorAvailabilityController(doctorAvailabilityService);
        app = await makeFastifyApp("/doctor-availability", sut.router);
    });

    afterEach(async () => {
        await app.close();
    });

    it("returns availability with status 200", async () => {
        const response = await request(app.server)
            .get("/doctor-availability/1")
            .query({ date: "2025-03-07T10:30:00" })
            .expect(200);

        expect(doctorAvailabilityService.isDoctorAvailable).toHaveBeenCalled();
        expect(response.body).toEqual({ available: true });
    });

    it("returns 400 for an invalid date format", async () => {
        const response = await request(app.server)
            .get("/doctor-availability/1")
            .query({ date: "invalid" })
            .expect(400);

        expect(response.body).toEqual({ error: "Invalid date format." });
    });

    it("returns 400 when the service rejects availability", async () => {
        doctorAvailabilityService.isDoctorAvailable.mockImplementation(() => {
            throw new Error("Doctor is not available at the specified date and time.");
        });
        const response = await request(app.server)
            .get("/doctor-availability/1")
            .query({ date: "2025-03-07T10:30:00" })
            .expect(400);

        expect(response.body).toEqual({ error: "Doctor is not available at the specified date and time." });
    });
});
