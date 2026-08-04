import { Repository } from "../../domain/repositories/repository.js";

export class DoctorRepository extends Repository {
    constructor() {
        super();
    }

    findByName(name) {
        return this.findAll().filter(doctor => doctor.name === name);
    }

    findBySpecialization(specialization) {
        return this.findAll().filter(doctor => doctor.specialties.includes(specialization));
    }
} 
