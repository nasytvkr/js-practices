let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let char = prompt("Enter an operator (+, -, *, /):");
let result;

if (char === "+") {
    result = num1 + num2;
    console.log(result);
} else if (char === "-") {
    result = num1 - num2;
    console.log(result);
} else if (char === "/") {
    if (num2 !== 0) {
        result = num1 / num2;
        console.log(result);
    } else {
        console.log("Error: Division by zero");
    }
} else if (char === "*") {
    result = num1 * num2;
    console.log(result);
} else {
    console.log("Error: Invalid operator");
}