export class Logger {
    constructor() {
        this.logs = []
    }

    log(message) {
        this.logs.push(message)

        console.log(`Logger: ${message}`)
    }

    print() {
        console.log(this.logs.length);
    }
}

export class SingletonLogger {
    constructor() {
        if (SingletonLogger.instance) {
            return SingletonLogger.instance
        }

        this.logs = []

        SingletonLogger.instance = this
    }

    log(message) {
        this.logs.push(message)

        console.log(`Logger: ${message}`)
    }

    print() {
        console.log(this.logs.length);
    }
}