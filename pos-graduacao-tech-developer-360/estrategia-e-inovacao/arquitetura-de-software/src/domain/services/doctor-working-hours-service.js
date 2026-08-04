import { WorkingHours } from "../value-objects/working-hours.js";

export class DoctorWorkingHoursService {
    constructor(doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    addWorkingHours(doctorId, day, timeSlot) {
        const doctor = this.doctorRepository.findById(doctorId);
 
        if (!doctor) {
            throw new Error("Doctor not found.");
        }

        if (!doctor.workingHours) {
            doctor.workingHours = new WorkingHours();
        }

        if (doctor.workingHours.hours.some((wh) => wh.day === day && wh.timeSlot === timeSlot)) {
            throw new Error("Working hours already exist.");
        }

        doctor.workingHours = new WorkingHours([
            ...doctor.workingHours.hours,
            { day, timeSlot },
        ])

        this.doctorRepository.update(doctor.id, doctor);

        return doctor;
    }

    removeWorkingHours(doctorId, day, timeSlot) {
        const doctor = this.doctorRepository.findById(doctorId);

        if (!doctor) throw new Error("Doctor not found.");

        if (!doctor.workingHours) {
            doctor.workingHours = new WorkingHours();
        }

        doctor.workingHours = new WorkingHours(
            doctor.workingHours.hours.filter(
                (wh) => !(wh.day === day && wh.timeSlot === timeSlot)
            )
        )

        this.doctorRepository.update(doctor.id, doctor);

        return doctor;
    }

    listWorkingHours(doctorId) {
        const doctor = this.doctorRepository.findById(doctorId);

        if (!doctor) throw new Error("Doctor not found.");

        if (!doctor.workingHours) {
            doctor.workingHours = new WorkingHours();
        }

        return doctor.workingHours.hours;
    }

    getWorkingHours(doctorId) {
        const doctor = this.doctorRepository.findById(doctorId);

        if (!doctor) throw new Error("Doctor not found.");

        if (!doctor.workingHours) {
            doctor.workingHours = new WorkingHours();
        }

        return doctor.workingHours;
    }

    isWithinWorkingHours(workingHours, date) {
        const dayOfWeek = date.toLocaleDateString("en-US", { weekday: "long" });

        const time = date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
        });

        return workingHours.hours.some(
            (workingHour) =>
                workingHour.day === dayOfWeek &&
                this.isTimeWithinSlot(time, workingHour.timeSlot)
        );
    }

    isTimeWithinSlot(time, timeSlot) {
        const [start, end] = timeSlot.split("-");

        return time >= start && time <= end;
    }
}
