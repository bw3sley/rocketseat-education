import { beforeEach, describe, expect, it } from "vitest";

import { DoctorSpecialtyService } from "./doctor-specialty-service.js";
import { DoctorRepository } from "../../infrastructure/persistence/doctor-repository.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";

describe("DoctorSpecialtyService", () => {
    let repository;
    let sut;

    beforeEach(() => {
        repository = new DoctorRepository();
        sut = new DoctorSpecialtyService(repository);
    });

    it("adds a specialty to an existing doctor", () => {
        const doctor = makeDoctor({ specialties: ["Cardiology"] });

        repository.add(doctor.id, doctor);

        const updatedDoctor = sut.addSpecialty(doctor.id, "Neurology");

        expect(updatedDoctor.specialties).toEqual(["Cardiology", "Neurology"]);
    });

    it("fails when adding a duplicate specialty", () => {
        const doctor = makeDoctor({ specialties: ["Cardiology"] });

        repository.add(doctor.id, doctor);

        expect(() => sut.addSpecialty(doctor.id, "Cardiology")).toThrow("Specialty already exists.");
    });

    it("removes a specialty from an existing doctor", () => {
        const doctor = makeDoctor({ specialties: ["Cardiology", "Neurology"] });

        repository.add(doctor.id, doctor);

        const updatedDoctor = sut.removeSpecialty(doctor.id, "Neurology");

        expect(updatedDoctor.specialties).toEqual(["Cardiology"]);
    });

    it("lists the doctor specialties", () => {
        const doctor = makeDoctor({ specialties: ["Cardiology", "Neurology"] });

        repository.add(doctor.id, doctor);

        expect(sut.listSpecialties(doctor.id)).toEqual(["Cardiology", "Neurology"]);
    });

    it("fails when the doctor does not exist", () => {
        expect(() => sut.addSpecialty(1, "Cardiology")).toThrow("Doctor not found.");
        expect(() => sut.removeSpecialty(1, "Cardiology")).toThrow("Doctor not found.");
        expect(() => sut.listSpecialties(1)).toThrow("Doctor not found.");
    });
});
