export class WorkingHours {
    constructor(hours = []) {
        this.hours = hours;
    }

    equals(other) {
        if (this.hours.length !== other.hours.length) {
            return false;
        }

        return this.hours.every((hour, index) => {
            const _other = other.hours[index];

            return hour.day === _other.day && hour.time_slot === _other.time_slot;
        })
    }
}