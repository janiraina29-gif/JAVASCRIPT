function Animal (type){
    this.type=type;
}
//prototype chaining:
Animal.prototype.speak = function () {
    return `${this.type} makes a sound.`;
}
let dog = new Animal ("Dog");
console.log (dog.speak());
//prototype chaining example 2:
Array.prototype.ABC = function () {
    return `custom method: ${this}.`;  //here this is a reference that takes the values of the object or array that called it.
}
let myArray = [1,2,3];
console.log (myArray.ABC());
