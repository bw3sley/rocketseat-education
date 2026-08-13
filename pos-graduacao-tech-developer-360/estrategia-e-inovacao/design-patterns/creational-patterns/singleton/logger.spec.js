import { Logger } from "./logger";

const logger1 = new Logger();

logger1.log("First log message");
logger1.log("Second log message");

const singletonLogger1 = new Logger();

singletonLogger1.log("First singleton log message");
singletonLogger1.log("Second singleton log message");