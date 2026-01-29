// Implémentation de la classe Voiture qui implémente l'interface Véhicule
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Création d'une instance de Voiture
var mycar = new Car("Toyota", "Corolla", 2022);
// Appel de la méthode start
mycar.start(); // Devrait afficher : "Car engine started"