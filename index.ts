// Définition de l'interface Véhicule
interface Vehicule {
    make: string;
    model: string;
    year: number;
    start(): void; // méthode qui ne renvoie rien
}

// Implémentation de la classe Voiture qui implémente l'interface Véhicule
class Car implements Vehicule {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Car engine started");
    }
}

// Création d'une instance de Voiture
const mycar = new Car("Toyota", "Corolla", 2022);

// Appel de la méthode start
mycar.start(); // Devrait afficher : "Car engine started"
