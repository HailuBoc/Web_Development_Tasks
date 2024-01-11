// Task 21: JavaScript Basics - Functions

// Function Declaration
function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("John"));
console.log(greet("Jane"));

// Function with Multiple Parameters
function add(a, b) {
    return a + b;
}

console.log("5 + 3 =", add(5, 3));

// Function with Default Parameters
function multiply(a, b = 1) {
    return a * b;
}

console.log("5 * 3 =", multiply(5, 3));
console.log("5 * 1 =", multiply(5));

// Arrow Function
const subtract = (a, b) => {
    return a - b;
};

console.log("10 - 3 =", subtract(10, 3));

// Arrow Function (Short Syntax)
const divide = (a, b) => a / b;

console.log("20 / 4 =", divide(20, 4));

// Function that returns an object
function createUser(name, age) {
    return {
        name: name,
        age: age,
        greet: function() {
            return "Hi, I'm " + this.name;
        }
    };
}

let user = createUser("John", 25);
console.log(user);
console.log(user.greet());

// Higher-order function
function applyOperation(a, b, operation) {
    return operation(a, b);
}

console.log("Using higher-order function:");
console.log(applyOperation(10, 5, add));
console.log(applyOperation(10, 5, subtract));
console.log(applyOperation(10, 5, multiply));
