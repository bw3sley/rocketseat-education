const TIME_OUT = 1000;

function Checking() {
    console.log("Checking...");
}

const interval = setInterval(Checking, TIME_OUT);

setTimeout(() => clearInterval(interval), TIME_OUT);