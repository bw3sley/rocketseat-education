class Poligono {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    get area() {
        return this.#calcArea();
    }

    #calcArea() { // Method wont be showed outside the class
        return this.height * this.width;
    }
}

let poligono = new Poligono(50, 60);
console.log(poligono.area);