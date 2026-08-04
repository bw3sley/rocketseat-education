import { beforeEach, describe, expect, it } from "vitest";

import { PatientRepository } from "./patient-repository.js";
import { makePatient } from "../../tests/factories/make-patient.js";

describe("PatientRepository", () => {
    let sut;

    beforeEach(() => {
        sut = new PatientRepository();
    });

    it("finds patients by exact name", () => {
        const joao = makePatient({ id: 1, name: "Joao Silva", bloodType: "O+" });
        const maria = makePatient({ id: 2, name: "Maria Souza", bloodType: "A+" });

        sut.add(joao.id, joao);
        sut.add(maria.id, maria);

        expect(sut.findByName("Joao Silva")).toEqual([joao]);
    });

    it("finds patients by blood type", () => {
        const first = makePatient({ id: 1, name: "Joao Silva", bloodType: "O+" });
        const second = makePatient({ id: 2, name: "Maria Souza", bloodType: "O+" });
        const third = makePatient({ id: 3, name: "Pedro Lima", bloodType: "A+" });

        sut.add(first.id, first);
        sut.add(second.id, second);
        sut.add(third.id, third);

        expect(sut.findByBloodType("O+")).toEqual([first, second]);
    });
});
