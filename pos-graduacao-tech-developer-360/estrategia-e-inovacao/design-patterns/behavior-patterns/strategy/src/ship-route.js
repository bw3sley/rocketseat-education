import { RouteStrategy } from './route-strategy.js';

export class ShipRoute extends RouteStrategy {
    calculate(origin, destination) {
        console.log(`Calculating ship route from ${origin} to ${destination}.`);
    }
}
