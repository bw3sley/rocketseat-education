import { RouteStrategy } from './route-strategy.js';

export class CarRoute extends RouteStrategy {
    calculate(origin, destination) {
        console.log(`Calculating car route from ${origin} to ${destination}.`);
    }
}
