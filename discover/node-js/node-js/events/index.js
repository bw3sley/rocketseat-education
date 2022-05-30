const { EventEmitter } = require("events");

const event = new EventEmitter();

event.on("say", (name) => {
    console.log(`Eu ouvi você: ${name}`);
});

event.once("say", (name) => {
    console.log(`Eu ouvi você: ${name}`);
});

event.emit("say", "Wesley");