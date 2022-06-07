class NutsAndBolts { // Abstract superclass
    constructor() {
        if(this.constructor === NutsAndBolts)
            throw new Error("Classe abstrata não pode ser instânciada");
    }

    get type() {
        throw new Error("Método 'get tipo' precisa ser implementado");
    }
}

class Fenda extends NutsAndBolts {
    constructor() {
        super();
    }

    get type() {
        return "Fenda";
    }
}

class Philips extends NutsAndBolts {
    constructor() {
        super();
    }

    get type() {
        return "Philips";
    }
}

class Allen extends NutsAndBolts {}

const fenda = new Fenda();
console.log(fenda.type);

const philips = new Philips();
console.log(philips.type);

const allen = new Allen();
console.log(allen.type);