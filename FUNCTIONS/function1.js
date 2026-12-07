/* Write a function named 'makeTea' that takes one parameter, 'typeOfTea' and returns a string like 'Making Green Tea' when called with 'Green Tea'. Store the result in a variable named 'teaOrder*/

function makeTea (typeOfTea){
    
        let teaOrder = `Making ${typeOfTea}`;
    
    return teaOrder;
}
let tea = makeTea ("GreenTea");

/* Create a function named 'orderTea' that takes one parameter, 'teaType'. Inside this function, create another function named 'confirmOrder' that returns a message like 'order confirmed for teaType'. call 'confirmOrder' from within 'orderTea' and return the result */

function orderTea (teaType){
    function confirmOrder (){
        return `Order confirmed for chai`;
    }
    return confirmOrder();
}
let orderConfirmation = orderTea ("chai");
console.log (orderConfirmation);

