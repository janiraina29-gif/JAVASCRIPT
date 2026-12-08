/* Write a function named 'processTeaOrder' that takes another function, 'makeTea' as a parameter and calls it with argument "earl grey". Return the result of calling 'makeTea'. */ 
function makeTea(typeOfTea){
return `make tea: ${typeOfTea}`;
}
function processTeaOrder (teaFunction){ //teaFunction is a placeholder so naming it after a literal function would not make any sense. 
return teaFunction('earl grey');

}
let order = processTeaOrder(makeTea);
console.log (order);

/* 
control on line number 9 first,
it calls the processTeaOrder function with the parameter of makeTea function.
then the control passes on to line number 5 where the parameter teaFunction is now replaced by the makeTea function.
inside it, it returns the function makeTea that is teaFunction is again replaced by makeTea and makeTea function is called with a parameter known as earl grey.
so, now the control is passed on to line number 2 and the makeTea function is called with typeoftea parameter as earl grey.
*/

/* 2. Write a function named 'createTeaMaker' that returns another function. The returned function should take one paramter, 'teaType' and return a message like 'making green tea'. Store the returned function in a variable named 'teaMaker' and call it with 'green tea'. */
function makingTea (teaType){
    return `making ${teaType}`;
}
function createTeaMaker (fn){
    let teaMaker = makingTea ("Green Tea");
    return teaMaker;
}
console.log (createTeaMaker (makingTea));