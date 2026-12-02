// FSD I - JavaScript Variables
// Open Developer Tools and select Console.

// Q1
console.log("========== Q1: Welcome ==========");
console.log("Welcome to JavaScript");

// Q2: Replace these sample values with your own details.
console.log("========== Q2: Personal Details ==========");
let studentName = "SHASHWAT BHADRE";
let rollNumber = "SCFU125087";
let branch = "CSE";
let city = "Your City";
console.log("Name:", studentName);
console.log("Roll Number:", rollNumber);
console.log("Branch:", branch);
console.log("City:", city);

// Q3
console.log("========== Q3: Reassign let ==========");
let marks = 50;
console.log("Initial marks:", marks);
marks = 75;
console.log("Updated marks:", marks);

// Q4: Replace with your actual college name.
// try/catch displays the expected error but allows later questions to run.
console.log("========== Q4: const reassignment error ==========");
const collegeName = "MIT VPU, SOLAPUR";
console.log("College:", collegeName);
try {
  collegeName = "New College Name";
} catch (error) {
  console.error("Expected Q4 error:", error.name + ": " + error.message);
}

// Q5: var can be redeclared; let cannot be redeclared in the same scope.
console.log("========== Q5: var and let redeclaration ==========");
var course = "B.Tech";
var course = "Computer Engineering";
console.log("var after redeclaration:", course);
let subject = "JavaScript";
console.log("let before attempted redeclaration:", subject);
try {
  eval('let subject = "Web Development"; let subject = "Full Stack Development";');
} catch (error) {
  console.error("Expected Q5 let redeclaration error:", error.name + ": " + error.message);
}

// Q6
console.log("========== Q6: Undefined and assignment ==========");
let x;
console.log("Before assignment:", x);
x = "Hello";
console.log("After assignment:", x);

// Q7
console.log("========== Q7: Swap values ==========");
let a = "Mango";
let b = "Apple";
console.log("Before swap:", "a =", a, "| b =", b);
let temp = a;
a = b;
b = temp;
console.log("After swap:", "a =", a, "| b =", b);

// Q8
console.log("========== Q8: Count changes ==========");
let count = 0;
console.log(count);
count = 1;
console.log(count);
count = 2;
console.log(count);
count = 3;
console.log(count);

// Q9: Corrected code.
// Fixes: identifier cannot start with a digit; const needs an initial value;
// let cannot be declared twice in the same scope.
console.log("========== Q9: Corrected code ==========");
let price = 100;
const correctedCity = "Pune";
let correctedName = "Riya";
correctedName = "Asha";
console.log("Price:", price);
console.log("City:", correctedCity);
console.log("Name:", correctedName);

// Q10: Replace sample values with your own details.
console.log("========== Q10: Student Card ==========");
const cardName = "Your Name";
let age = 19;
const cardCourse = "B.Tech";
const cardCollege = "Your College Name";
console.log("----- STUDENT CARD -----");
console.log("Name:", cardName);
console.log("Age:", age);
console.log("Course:", cardCourse);
console.log("College:", cardCollege);
console.log("------------------------");
