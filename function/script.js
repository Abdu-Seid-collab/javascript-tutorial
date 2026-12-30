// function declaration
// function add(a,b){
//     return a + b
// }
// console.log(add(20, 4));
// function multiply(c, d){
//     return c * d;
// }
// console.log(multiply(20, 3));
// function divide(e, f){
//     return e / f;
// }
// console.log(divide(21, 3));
// function substruct (g, h){
//     return g - h;
// }
// console.log(substruct(21, 7));

//function expression
// const add = function(a, b){
//     return a + b;
// }
// console.log(add(14, 7));
// const multiply = function(c, d){
//     return c * d;
// }
// console.log(multiply(7, 3));
// const divide = function( e, f){
//     return e / f;
// }
// console.log(multiply(21, 3));
// const substruct = function(g, h){
//     return g - h;
// }
// console.log(substruct(21, 7));

//Arrow function
// const add = (a, b) => {
//     return a + b;
// }
// console.log(add(15, 5));
// const multiply = (c, d) => {
//     return c *d;
// }
// console.log(multiply(5, 5));
// const divide = (e, f) => {
//     return e / f;
// }
// console.log(divide(25, 5));
// const substruct = (g, h) => {
//     return g - h;
// }
// console.log(substruct(125, 25));


// const greet = (name) => `hello, ${name}`
// console.log(greet('ABDU'));


// const square = (n) => n * n;
// console.log(square(3));


// function subtotal(price, quantity=1,taxrate=0.15){
//     const subtotal = price * quantity
//     return subtotal + subtotal * taxrate;
// }
// console.log(subtotal(100, 2));


// function discountedPrice(price, discountRate=0.1){
//     const discount = price * discountRate;
//     return  price - discount; 
// }
// console.log(discountedPrice(200,0.25));

// function finalPrice(price, quantity = 1, discountRate = 0.1, taxRate = 0.15){
//     const subtotal = price * quantity;
//     const discount = subtotal * discountRate;
//     const totalPrice = subtotal - discount;
//     const afterTax = totalPrice * taxRate;
//     return totalPrice + afterTax;
// }
// console.log(finalPrice(100,3));



// function repeat(times, action) {
//   for (let i = 0; i < times; i++) action(i);
// }
 
// repeat(3, (i) => console.log(`Hello #${i}`));


// const shop ="Abdi store"

// function sell() {
//     const item ="pen"
//     if(true){
//         let price = 10
//         console.log(shop, item, price);
//     }
//     console.log(item);
//     console.log(price);
// }

// sell()

// function sayName() {
//     console.log("Abdi");
// }
// sayName()

// function repeat(times, action) {
//     for(let i = 0; i < times; i++) action(i);
// }
// repeat(5,(i) => console.log(`Hello #${i+1}`));

//practical exercises

//Q1 
// function isEven(n) {
//     return n % 2 === 0;   //or const isEven = n => n % 2 ? true : false;
// }
// console.log(isEven(8));

// Q2
// const celisiusToFahrenheit = (c) => c * 9 / 5 + 32;
// console.log(celisiusToFahrenheit(10));
// const fahrenheitToCelisius = (f) => (f - 32) * 5 / 9;

//Q3
// function mitGrade (score) {
    
//     if(score >= 90) return "Excelent"
//     else if(score >= 75) return "Very good"
//     else if(score >= 65) return "Good"
//     else if(score >= 56) return "Satisfactory"
//     return "Not yet competent"
// }
// console.log(mitGrade(86));

// Q4
// function calculateTotal(price, quantity, discount = 0){
//     const subtotal = price * quantity;
//     // const discount = discount / 100;
//     const discounted = subtotal * (discount / 100);
//     return subtotal - discounted;
// }
// console.log(calculateTotal(100,2,10));

//Q5
// function max(a, b, c){
//     if(a >= b && a >= c) return a
//     if(b >= a && b >= c) return b
//     return c
// }
// console.log(max(10, 5, 23));
//0r 
// function max(a, b, c){
//     let maximum = a;
//     if(b > maximum)
// }