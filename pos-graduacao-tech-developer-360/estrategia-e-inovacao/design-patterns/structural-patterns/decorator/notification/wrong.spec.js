class Notifier {
  send(message) {
    console.log(`Sending message by email: ${message}`);
  }
}

class SmsNotifier extends Notifier {
  send(message) {
    super.send(message)
    console.log(`Sending message by SMS: ${message}`);
  }
}

class SlackNotifier extends Notifier {
  send(message) {
    super.send(message)
    console.log(`Sending message by Slack: ${message}`);
  }
}

const notifier = new SmsNotifier();

notifier.send("System under maintenance!")
