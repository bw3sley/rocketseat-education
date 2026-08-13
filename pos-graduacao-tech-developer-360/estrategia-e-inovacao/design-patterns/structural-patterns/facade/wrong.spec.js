class EmailService {
    sendMail(to, message) {
        console.log(`Sending the e-mail to ${to}: ${message}`)
    }
}

class SMSService {
    sendSMS(to, message) {
        console.log(`Sending the SMS to ${to}: ${message}`)
    }
}

class PushNotificationService {
    sendPushNotification(to, message) {
        console.log(`Sending the push notification to ${to}: ${message}`)
    }
}

const emailService = new EmailService();
const smsService = new SMSService();
const pushNotification = new PushNotificationService();

emailService.sendMail("user@example.com", "Sent!")
smsService.sendSMS("", "9999999999", "Sent!")
PushNotificationService.sendPushNotification("@user", "Sent!")