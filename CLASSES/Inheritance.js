class Vehicle {
    constructor (make,model){   //constructor function used to define variables.
        this.make=make;
        this.model=model;
    }
    start (){   //function inside a class is known as method and it doesn't need the "function" keyword.
        return `${this.model} is a car from ${this.make}`;
    }
}

class Car extends Vehicle {   //extends keyword is used for inheritance.
    drive(){
        return `${this.make} : This is an inheritance example.`;
    }
}

let myCar = new Car ("Toyota", "Camry");
console.log (myCar.start());  //since it has inherited the Vehicle class, the methods in Vehicle class can be accessed by the Car class too.
console.log (myCar.drive());