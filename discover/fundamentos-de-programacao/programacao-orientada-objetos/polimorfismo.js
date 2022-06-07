class Athlete {
    weight;
    category;

    constructor(weight) {
        this.weight = weight;
    }

    defineCategory() {
        if(this.weight <= 50) return this.category = "Infantil";

        else if(this.weight <= 65) return this.category = "Juvenil";

        this.category = "Adulto";
    }
}

class Fighter extends Athlete {
    constructor(weight) {
        super(weight);
    }

    defineCategory() {
        if(this.weight <= 54) return this.category = "Pluma";

        else if(this.weight <= 60) return this.category = "Leve";
    
        else if(this.weight <= 75) return this.category = "Meio-Leve";

        this.category = "Pesado";
    }
}