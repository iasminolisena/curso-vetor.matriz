class Cachorro {
    constructor(raça, cor, porte) {
        this.raça = raça;     // atributo
        this.cor = cor;       // atributo
        this.porte = porte;   // atributo
    }

    // Método 1
    latir() {
        console.log("Au au!");
    }

    // Método 2
    comer() {
        console.log(`O cachorro de raça ${this.raça}, esta comendo ração para porte ${this.porte}`);
    }

    // Método 3
    correr() {
        console.log(`${this.raça} está correndo!`);
    }
}

// Criação de Objetos
let dog1 = new Cachorro("Labrador", "Amarelo", "Grande");
let dog2 = new Cachorro("Poodle", "Branco", "Pequeno");
let dog3 = new Cachorro("Pastor Alemão", "Marrom", "Grande");

//Uso dos métodos dos objetos
dog1.latir();
dog1.comer();

dog2.latir();
dog2.correr();

dog3.comer();










