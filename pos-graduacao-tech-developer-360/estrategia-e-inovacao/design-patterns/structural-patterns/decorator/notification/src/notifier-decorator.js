export class NotifierDecorator {
    constructor(notifier) {
        this.notifier = notifier;
    }

    send(message) {
        this.notifier.send(message);
    }
}
