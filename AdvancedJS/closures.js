function outer(){
    counter = 4;
   return function(){
counter ++;
return counter;
    }
}

let increment = outer();
console.log (increment()); //5
console.log (increment()); //6
console.log (increment()); //7

//therefore, closures are functions in which another function is defined and it retains the memory of the function call.