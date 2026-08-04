import { Doctor } from "../../domain/entities/doctor.js";

export function makeDoctor(overrides = {}) {
    const {
        id = 1,
        rcm = `${id}`,
        name = "Dr. Smith",
        specialties = ["Cardiology"],
        phone = "11999999999",
        workingHours,
    } = overrides;

    return new Doctor(id, rcm, name, specialties, phone, workingHours);
}
