import { Logistic } from ".";

import { Truck } from "../transport/truck";

export class GroundLogistic extends Logistic {
    createTransport() {
        return new Truck();
    }
}