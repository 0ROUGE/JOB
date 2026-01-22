for (let i = 0; i < 5; i++) {
    console.log("Hello");
}


let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("Sum of first 10 numbers: " + sum);

function funcAdd(a, b) {
    return a + b;
}

function funcMultiply(a, b) {
    return a * b;
}


let val1 = parseFloat(prompt("Enter first number:"));
let val2 = parseFloat(prompt("Enter second number:"));

let additionResult = funcAdd(val1, val2);
let multiplicationResult = funcMultiply(val1, val2);

console.log("Sum of the two values: " + additionResult);
console.log("Product of the two values: " + multiplicationResult);
