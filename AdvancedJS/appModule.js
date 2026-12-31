//for importing normal functions, use curly braces.
import {add, subtract} from "./functionsModule.js";

//for importing default functions, write the name of the function normally without using curly braces.
import multiply from "./functionsModule.js";

let addition = add (5,2);
let subtraction = subtract (5,2);
let multiplication = multiply (5,2);

console.log (addition);
console.log (subtraction);
console.log (multiplication);