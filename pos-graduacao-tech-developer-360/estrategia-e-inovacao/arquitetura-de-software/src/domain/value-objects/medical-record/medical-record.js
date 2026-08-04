import { Diagnosis } from "./diagnosis.js";
import { Medication } from "./medication.js";
import { Treatment } from "./treatment.js";

export class MedicalRecord {
    constructor() {
        this.diagnosis = [];
        this.treatments = [];
        this.medicines = [];
    }

    addDiagnosis(diagnosis) {
        if (!(diagnosis instanceof Diagnosis)) {
            throw new Error("Invalid diagnosis object.");
        }

        this.diagnosis.push(diagnosis);
    }

    addTreatment(treatment) {
        if (!(treatment instanceof Treatment)) {
            throw new Error("Invalid treatment object.");
        }

        this.treatments.push(treatment);
    }

    addMedicine(medicine) {
        if (!(medicine instanceof Medication)) {
            throw new Error("Invalid medicine object.");
        }

        this.medicines.push(medicine);
    }

    equals(other) {
        return this.diagnosis.length === other.diagnosis.length &&
            this.treatments.length === other.treatments.length &&
            this.medicines.length === other.medicines.length &&
            this.diagnosis.every((diagnosis, index) => diagnosis.equals(other.diagnosis[index])) &&
            this.treatments.every((treatment, index) => treatment.equals(other.treatments[index])) &&
            this.medicines.every((medicine, index) => medicine.equals(other.medicines[index]));
    }
}
