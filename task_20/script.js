// Task 20: JavaScript Basics - Conditions and Loops

// If/Else Conditions
let score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else {
    console.log("Grade: F");
}

// Switch Statement
let day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    default:
        console.log("Other day");
}

// For Loop
console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
    console.log("Number:", i);
}

// While Loop
console.log("While Loop:");
let count = 1;
while (count <= 5) {
    console.log("Count:", count);
    count++;
}

// For...of Loop (for arrays)
console.log("For...of Loop:");
let fruits = ["apple", "banana", "orange"];
for (let fruit of fruits) {
    console.log("Fruit:", fruit);
}

// For...in Loop (for objects)
console.log("For...in Loop:");
let person = { name: "John", age: 25, city: "New York" };
for (let key in person) {
    console.log(key + ":", person[key]);
}
