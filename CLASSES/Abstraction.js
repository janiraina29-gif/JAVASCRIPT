class coffeeMachine{
    start(){
        return `starting the machine...`;
    }
    brewCoffee(){
        return `Brewing Coffee`;
    }
    pressStartButton(){
        let msg1= this.start();
        let msg2= this.brewCoffee();
        return `${msg1} + ${msg2}`;
    }
}

let myMachine = new coffeeMachine ();
console.log (myMachine.pressStartButton());
//when the user starts the machine by calling the pressStartButton method, the details about the methods start and brewCoffee about how they work behind the scenes inside the pressStartButton method are hidden from the user, this is known as Abstraction.