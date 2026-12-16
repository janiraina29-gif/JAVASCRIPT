class Calculator {
    static add (a,b){
        return a+b;
    }
}

//wrong way of using static method:
/* let minical = new Calculator;
console.log (minical.add(2,3));*/

//right way of using static method:
console.log (Calculator.add(2,3));


/* static method is used when you want to call a method directly using class and not by using an object. */