import { NotifierDecorator } from "./notifier-decorator.js";

export class SlackDecorator extends NotifierDecorator {
    send(message) {
        super.send(message);
        console.log(`Sending message by Slack: ${message}`);
    }
}
