import { Readable, Writable, Transform } from "node:stream";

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

// new OneToHundredStream().pipe(process.stdout);

class MultiplyByTenStream extends Writable {
    _write(chunk, encoding, callback) {
        console.log(Number(chunk.toString()) * 10);

        callback();
    }
}

// new OneToHundredStream().pipe(new MultiplyByTenStream());

class InverseNumberStream extends Transform {
    _transform(chunk, encoding, callback) {
        const transformed = Number(chunk.toString()) * -1;

        callback(null, Buffer.from(String(transformed)));
    }
}

new OneToHundredStream()
    .pipe(new InverseNumberStream())
    .pipe(new MultiplyByTenStream());