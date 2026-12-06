//new and this keyword:
function Person (name, age){
    this.name= name;
    this.age=age;
}
let Person1= new Person ("Riya", 23);
console.log (Person1);

//defining a function inside the constructor function
function Tea (type){
    this.type=type;
    this.description = function (){
        return `This is a cup of ${this.type}`;
    }
}
let LemonTea= new Tea ("Lemon Tea");
console.log (LemonTea.description());