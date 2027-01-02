function Person (name){
    this.name = name;
}

Person.prototype.greet = function (){
    console.log (`Hello, my name is ${this.name}`);
}

let Bob = new Person ("Bob");
Bob.greet();

//in Javascript, object inherit properties from other objects via prototype chain is known as prototype chaining. 