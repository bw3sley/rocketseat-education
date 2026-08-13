import { Logistic } from ".";

import { Ship } from "../transport/ship";

export class SeaLogistic extends Logistic {
    createTransport() {
        return new Ship();
    }
}