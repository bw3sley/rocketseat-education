import { RouteStrategy } from './route-strategy.js';

export class WalkingRoute extends RouteStrategy {
    calculate(origin, destination) {
        console.log(`Calculating walking route from ${origin} to ${destination}.`);
    }
}
