import { MedicalRecord } from "../value-objects/medical-record/medical-record.js";

export class Patient {
    constructor(
        id,
        identificationDocument,
        name,
        birthDate,
        gender,
        bloodType,
        address,
        phone,
        email,
        emergencyContact
    ) {
        this.id = id;
        this.identificationDocument = identificationDocument;
        this.name = name;
        this.gender = gender;
        this.bloodType = bloodType;
        this.birthDate = birthDate;
        this.address = address;
        this.phone = phone;
        this.email = email;

        this.emergencyContact = emergencyContact;

        this.allergies = [];

        this.exams = [];
        this.appointments = [];

        this.medicalRecord = new MedicalRecord();
    }
}
