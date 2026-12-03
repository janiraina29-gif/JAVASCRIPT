function discount(discount) { 
  return function (price) { 
    return price - price * (discount / 100); 
  } 
} 

// 1. Create a reusable function for a 10% discount
let ten = discount(10); 
let twenty = discount(20); 

// 2. Pass the price (200) into your discounter function
let finalPrice = (twenty(200)); 

// 3. Print the result to the console (Outputs: 180)
console.log(finalPrice); 

//returning hello raina:
function makeGreeting(name){
    return function (){
        console.log(`hello ${name}`);
    }
}
let greet= makeGreeting("Raina");
greet();

//return the favourite animal
function makeAnimal(animal){
    return function(){
        console.log (`your favourite animal is ${animal}`);
    }
}
let favAnimal=makeAnimal("dog");
favAnimal();

//multiply two numbers using the closure technique:
function multiplying(x){
    return function (y){
        console.log (x*y);
    }
}
let num1=multiplying(2);
num1(3);

//increasing counter:
function counter(){
    let count=0;
    return function(){
        count++;
        console.log(count);
    }
}
let number=counter();
number();
number();
number();

//power to the number function:
function makePower(r){
    return function(s){
        let power=1;
for (let i=1;i<=r;i++){
    power= s*power;
}
console.log(power);
    }
}
let numb=makePower(3);
numb(2);