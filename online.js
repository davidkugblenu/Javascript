function addTwoNumbers () {
 let num1 = 5;
 let num2 = 10; 

 let sum = num1 + num2;
 console.log(`The sum of ${num1} and ${num2} is ${sum}.`);
}

function addTwoNumbers (num1, num2) {
    // scope of the function or where we write our code is called function scope
    let sum = num1 + num2; // local variable
console.log(`The sum of num1 and num2 is: ${sum}.`);
}

//calling the function
addTwoNumbers(20, 7 );


function divideTwoNumbers (x, y) {
    let result = x / y;
    console.log(`The division of x with y is: ${result}.`);
}
divideTwoNumbers(49, 7);