var number = 5;
var factorial = 1;

for (let i = 1; i <= number; i++) {
    factorial *= i;
}

console.log("Factorial of " + number + " is " + factorial);