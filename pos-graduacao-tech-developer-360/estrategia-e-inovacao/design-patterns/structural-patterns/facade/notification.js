class NotificationFacade {
    constructor() {
        this.emailService = new EmailService();
        this.smsService = new SMSService();
        this.pushNotificationService = new PushNotificationService() 
    }

    sendNotification(type, to, message) {
        switch (type) {
            case "email":
                this.emailService.sendMail(to, message)
            break;

            case "sms":
                this.smsService.sendSMS(to, message);
            break;

            case "push":
                this.pushNotificationService(to, message)
            break;

            default:
                console.log("Invalid notification type")
        }
    }
}

const notifier = new NotificationFacade();

notifier.sendNotification("email", "user@example.com", "Sent!")
notifier.sendNotification("sms", "9999999999", "Sent!")
notifier.sendNotification("push", "@user", "Sent!")