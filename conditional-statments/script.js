// const score =prompt();

// if (score >=90){
//     console.log('excellent');
// }else if (score >=80) {
//     console.log('very good');
// }else if (score >=55) {
//     console.log('pass');
// } 
// else {
//     console.log('fired');
// }

//ternary operator(short hand of if statement)
// const age = prompt();

// age >= 20 ? console.log('Adult') : console.log('Minor')


//practical exercise
//Q1
// const mitGrade = prompt();
// if (mitGrade >= 90){
//     console.log('Excellent');
// }else if(mitGrade >=75){
//     console.log('Very good');
// }else if(mitGrade >= 65){
//     console.log('Good');
// }else if (mitGrade >= 56){
//     console.log('Satisfactory');
// }else{
//     console.log('Not yet competent');
// }
//Q2
const userName = 'admin';
const password =1234;

userName ==='admin' && password === 1234 ? console.log('Welcome') : console.log('Wrong credentials');

//Q3
// let number =prompt();
// number % 2 == 1 ? console.log('odd') : console.log('even');

//Q4
const shippingFee = prompt();
if (shippingFee <= 1000){
    console.log('It is free');
}else{
    console.log('Pay 100');
}

//Q5
const month = 7;
let monthName;

switch (month){
    case 1:
        monthName = 'jan'
        break;
    case 2:
        monthName = 'Feb'
        break; 
    case 3:
        monthName = 'Mar'
        break; 
    case 4:
        monthName = 'Apr';
        break; 
    case 5:
        monthName = 'May'
        break; 
    case 6:
        monthName = 'Jun'
        break; 
    case 7:
        monthName = 'Jul'
        break;
    case 8:
        monthName = 'Aug'
        break;  
    case 9:
        monthName = 'Sep'
        break; 
    case 10:
        monthName = 'Oct'
        break; 
    case 11:
        monthName = 'Nov'
        break;
    case 12:
        monthName = 'Dec'
        break;                           
}
console.log(monthName);
