export class NotificationService {
    sendEmailNotification(email, message) {
        console.log(`Sending email to ${email}: ${message}`);
    }

    notifyAppointmentScheduled(patient, appointment) {
        const message = `Dear ${patient.name}, your appointment with Dr. ${appointment.doctor.name} is scheduled for ${appointment.date}.`;
        
        this.sendEmailNotification(patient.email, message);
    }
}