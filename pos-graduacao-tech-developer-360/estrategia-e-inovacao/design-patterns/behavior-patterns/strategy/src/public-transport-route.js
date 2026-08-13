import { RouteStrategy } from './route-strategy.js';

export class PublicTransportRoute extends RouteStrategy {
    calculate(origin, destination) {
        console.log(`Calculating public transport route from ${origin} to ${destination}.`);
    }
}
