import { Notifier } from "./notifier.js";
import { SmsDecorator } from "./sms-decorator.js";
import { SlackDecorator } from "./slack-decorator.js";

const notifierBase = new Notifier();

const notifierSMS = new SmsDecorator(notifierBase)

const notifierSlack = new SlackDecorator(notifierSMS)

const notifierSlack2 = new SlackDecorator(notifierSlack)

notifierSlack2.send("System under maintenance!")
