import { GroundLogistic } from "./logistic/ground";
import { SeaLogistic } from "./logistic/sea";

const logisticType = "ground";

let transport;

if (logisticType === "ground") {
    transport = new GroundLogistic();
}

else if (logisticType === "sea") {
    transport = new SeaLogistic();
}

transport.deliverLoad();