import { Injectable } from '@nestjs/common';
import { createWriteStream } from 'node:fs';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getK8s(): string {
    const file = createWriteStream('rocketset.txt');

    for (let counter = 0; counter < 10000; counter++) {
      file.write('Estou escrevendo em um arquivo\n');
    }

    file.end();

    return 'Kubernetes is awesome!';
  }
}
