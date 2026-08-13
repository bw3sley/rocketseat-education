class Navigator {
    calculateRoute(type, origin, destination) {
        if (type === 'car') {
            console.log(`Calculating car route from ${origin} to ${destination}.`);
        } else if (type === 'walking') {
            console.log(`Calculating walking route from ${origin} to ${destination}.`);
        } else if (type === 'publicTransport') {
            console.log(`Calculating public transport route from ${origin} to ${destination}.`);
        } else {
            console.log('Route type is unknown.');
        }
    }
}

const navigator = new Navigator();

navigator.calculateRoute('car', 'University', 'Airport');
navigator.calculateRoute('walking', 'University', 'Airport');
navigator.calculateRoute('publicTransport', 'Mall', 'Home');
navigator.calculateRoute('ship', 'Rio de Janeiro', 'Santos');
