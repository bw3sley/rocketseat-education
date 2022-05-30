const TIME_OUT = 1000;

function Finished() {
    console.log("Done!");
}

const timer = setTimeout(Finished, TIME_OUT);
clearTimeout(timer);