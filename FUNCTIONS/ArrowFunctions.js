/* Write an arrow function named 'calculateTotal' that takes two parameters: price and quantity. the function should return the total cost by multiplying the 'price' and 'quantity'. Store the result in a variable named 'totalCost'. */
const calculateTotal = (price, quantity) => {
    return price*quantity;
}
let totalCost = calculateTotal (499, 100);
console.log (totalCost);