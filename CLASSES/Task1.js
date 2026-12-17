//create a constructor function Animal that has a method speak() that returns 'Animal Speaking'. Then create another constructor Dog that inherits from Animal using prototypes. The Dog constructor should add a method bark () that returns 'Woof!'. Demonstrate prototype chaining between Dog and Animal.
function Animal (type){
    this.type = type;
}

//defining the Animal method:
Animal.prototype.speak = function (){
    return `Animal speaking`;
}

//declaring the Dog constructor:
function Dog (){

}

//Dog contructor inheriting the Animal constructor using prototype:
Dog.prototype = Object.create(Animal.prototype);

//defining the bark method:
Dog.prototype.bark = function (){
    return `Woof!`;
}

//prototype chaining:
Dog.prototype.Constructor = Dog;
console.log (Animal.prototype.speak());
console.log (Dog.prototype.bark());
