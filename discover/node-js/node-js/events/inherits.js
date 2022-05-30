const { inherits } = require("util");

const { EventEmitter } = require("events");

function Character(name) {
    this.name = name;
}

inherits(Character, EventEmitter);

const Chapolin = new Character("Chapolin");

Chapolin.on("help", () => console.log(`Eu! O ${Chapolin.name} colorado!`));

console.log("Oh! E agora, quem poderá me defender?");

Chapolin.emit("help");