//Give an example code for "Throwing Errors"
function Person (name, age){
    
    //throwing error:
    if (age <= 0){
        throw new Error('Age must be a positive number.');
        
        
    }


    this.name = name;
    this.age = age;

    this.greet = function (){
        return `Hello, I am ${this.name}`;
    }
}
let Person1 = new Person ("Rahul", 32);
let Person2 = new Person ("Priya", -5);
console.log (Person1.greet());
console.log (Person2.greet());