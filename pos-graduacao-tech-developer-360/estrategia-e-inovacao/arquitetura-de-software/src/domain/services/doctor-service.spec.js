import { beforeEach, describe, expect, it } from "vitest";

import { DoctorService } from "./doctor-service.js";
import { DoctorRepository } from "../../infrastructure/persistence/doctor-repository.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";

function makeDoctorPayload(overrides = {}) {
    return {
        id: 1,
        rcm: "12345",
        name: "Dr. Smith",
        specialties: ["Cardiology"],
        phone: "11999999999",
        ...overrides,
    };
}

describe("DoctorService", () => {
    let repository;
    let sut;

    beforeEach(() => {
        repository = new DoctorRepository();
        sut = new DoctorService(repository);
    });

    it("creates and stores a doctor", () => {
        const doctor = sut.addDoctor(makeDoctorPayload());

        expect(doctor.name).toBe("Dr. Smith");
        expect(repository.findById(doctor.id)).toBe(doctor);
    });

    it("finds a doctor by id", () => {
        const doctor = makeDoctor();

        repository.add(doctor.id, doctor);

        expect(sut.findDoctorById(doctor.id)).toBe(doctor);
    });

    it("lists all doctors", () => {
        const first = makeDoctor({ id: 1, name: "Dr. Smith" });
        const second = makeDoctor({ id: 2, name: "Dr. Jones" });

        repository.add(first.id, first);
        repository.add(second.id, second);

        expect(sut.findAllDoctors()).toEqual([first, second]);
    });

    it("updates an existing doctor", () => {
        const doctor = makeDoctor();

        repository.add(doctor.id, doctor);

        const updatedDoctor = sut.updateDoctor(doctor.id, { name: "Dr. Updated" });

        expect(updatedDoctor.name).toBe("Dr. Updated");
        expect(repository.findById(doctor.id).name).toBe("Dr. Updated");
    });

    it("fails to update a missing doctor", () => {
        expect(() => sut.updateDoctor(1, { name: "Dr. Updated" })).toThrow("Doctor not found");
    });

    it("deletes an existing doctor", () => {
        const doctor = makeDoctor();

        repository.add(doctor.id, doctor);

        const deletedDoctor = sut.deleteDoctor(doctor.id);

        expect(deletedDoctor).toBe(doctor);
        expect(repository.findById(doctor.id)).toBeUndefined();
    });

    it("fails to delete a missing doctor", () => {
        expect(() => sut.deleteDoctor(1)).toThrow("Doctor not found");
    });
});
