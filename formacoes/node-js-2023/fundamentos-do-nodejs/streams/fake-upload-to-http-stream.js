import { Readable } from "node:stream";

class OneToHundredStream extends Readable {
    index = 1

    _read() {
        const counter = this.index++;

        setTimeout(() => {
            if (counter > 100) {
                this.push(null);
            }

            else {
                const buf = Buffer.from(String(counter));

                this.push(buf);
            }
        }, 1000)
    }
}

fetch("https://localhost:3334", {
    method: "POST",
    body: new OneToHundredStream()
}).then(response => {
    return response.text();
}).then(data => {
    console.log(data);
});