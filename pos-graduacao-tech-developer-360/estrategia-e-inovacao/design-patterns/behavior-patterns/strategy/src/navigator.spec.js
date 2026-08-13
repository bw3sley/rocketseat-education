import { CarRoute } from './car-route.js';
import { Navigator } from './navigator.js';
import { PublicTransportRoute } from './public-transport-route.js';
import { ShipRoute } from './ship-route.js';
import { WalkingRoute } from './walking-route.js';

const navigator = new Navigator();

navigator.setStrategy(new CarRoute());
navigator.calculateRoute('University', 'Airport');

navigator.setStrategy(new PublicTransportRoute());
navigator.calculateRoute('Airport', 'Mall');

navigator.setStrategy(new WalkingRoute());
navigator.calculateRoute('Mall', 'Home');

navigator.setStrategy(new ShipRoute());
navigator.calculateRoute('Rio de Janeiro', 'Santos');
