import { NotifierDecorator } from "./notifier-decorator.js";

export class SmsDecorator extends NotifierDecorator {
    send(message) {
        super.send(message);
        console.log(`Sending message by SMS: ${message}`);
    }
}
