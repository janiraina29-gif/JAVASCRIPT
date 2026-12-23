const Person = {
    name : 'bob',
    greet (){
        console.log (`Hi, my name is ${this.name}`);
    },
}

Person.greet ();

//transferring the greet function from Person to greetFunction, this causes the greet function to lose its context.
const greetFunction = Person.greet;
//therefore, calling this function gives undefined instead of the name bob.
greetFunction();

const BoundGreet = Person.greet.bind ({name : 'John'});
BoundGreet();