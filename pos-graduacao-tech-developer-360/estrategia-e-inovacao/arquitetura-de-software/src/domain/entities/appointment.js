export class Appointment {
    constructor(id, date, doctor, patient, reason, status, notes) {
        this.id = id;
        this.date = date;
        this.doctor = doctor;
        this.patient = patient;
        this.reason = reason;
        this.status = status;
        this.notes = notes;
    }

    hasConflict(other) {
        return this.date.getTime() === other.date.getTime();
    }
}