import { beforeEach, describe, expect, it } from "vitest";

import { DoctorRepository } from "./doctor-repository.js";
import { makeDoctor } from "../../tests/factories/make-doctor.js";

describe("DoctorRepository", () => {
    let sut;

    beforeEach(() => {
        sut = new DoctorRepository();
    });

    it("finds doctors by exact name", () => {
        const first = makeDoctor({ id: 1, rcm: "12345" });
        const second = makeDoctor({ id: 2, rcm: "67890", name: "Dr. Jones", specialties: ["Neurology"], phone: "11888888888" });

        sut.add(first.id, first);
        sut.add(second.id, second);

        expect(sut.findByName("Dr. Smith")).toEqual([first]);
    });

    it("finds doctors by specialty", () => {
        const first = makeDoctor({ id: 1, rcm: "12345" });
        const second = makeDoctor({ id: 2, rcm: "67890", name: "Dr. Jones", specialties: ["Neurology", "Cardiology"], phone: "11888888888" });
        const third = makeDoctor({ id: 3, rcm: "22222", name: "Dr. Brown", specialties: ["Orthopedics"], phone: "11777777777" });

        sut.add(first.id, first);
        sut.add(second.id, second);
        sut.add(third.id, third);

        expect(sut.findBySpecialization("Cardiology")).toEqual([first, second]);
    });
});
