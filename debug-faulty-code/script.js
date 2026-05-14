// ============================================
// DEBUG FAULTY CODE - PRACTICE EXERCISES
// ============================================

// EXERCISE 1: SYNTAX ERRORS
// ============================================
function exercise1_Faulty() {
    // ERROR 1: Missing closing parenthesis
    console.log("Exercise 1 - Faulty Code"
    
    // ERROR 2: Missing semicolon and incorrect variable declaration
    var message = "Hello World"
    var number = 42
    
    // ERROR 3: Missing closing brace
    if (number > 40) {
        console.log("Number is greater than 40")
    // Missing closing brace here
    
    return message;
}

// CORRECTED VERSION - Exercise 1
function exercise1_Fixed() {
    console.log("Exercise 1 - Fixed Code");
    
    var message = "Hello World";
    var number = 42;
    
    if (number > 40) {
        console.log("Number is greater than 40");
    }
    
    return message;
}

// ============================================
// EXERCISE 2: RUNTIME ERRORS
// ============================================
function exercise2_Faulty() {
    console.log("Exercise 2 - Faulty Code");
    
    // ERROR 1: Accessing undefined variable
    var result = undefinedVariable + 10;
    console.log(result);
    
    // ERROR 2: Calling a method on null/undefined
    var obj = null;
    obj.property = "value";
    
    // ERROR 3: Type mismatch - calling non-function as function
    var notAFunction = 42;
    notAFunction();
    
    return "Completed";
}

// CORRECTED VERSION - Exercise 2
function exercise2_Fixed() {
    console.log("Exercise 2 - Fixed Code");
    
    // Initialize variable before using
    var undefinedVariable = 15;
    var result = undefinedVariable + 10;
    console.log("Result: " + result);
    
    // Initialize object before accessing
    var obj = {};
    obj.property = "value";
    console.log("Object property: " + obj.property);
    
    // Use function correctly
    var notAFunction = 42;
    console.log("Number value: " + notAFunction);
    
    return "Completed";
}

// ============================================
// EXERCISE 3: LOGIC ERRORS
// ============================================
function exercise3_Faulty() {
    console.log("Exercise 3 - Faulty Code");
    
    // ERROR 1: Wrong calculation
    function calculateSum(a, b) {
        return a - b;  // Should be addition, not subtraction
    }
    
    var sum = calculateSum(5, 3);
    console.log("Sum of 5 and 3: " + sum);  // Outputs 2, but should be 8
    
    // ERROR 2: Wrong comparison operator
    function checkEven(num) {
        return num % 2 == 1;  // Should be == 0 for even numbers
    }
    
    console.log("Is 4 even? " + checkEven(4));  // Outputs false, should be true
    
    // ERROR 3: Infinite loop condition (commented out to prevent freezing)
    // for (var i = 0; i <= 10; i--) {  // i decrements, so i <= 10 is always true
    //     console.log(i);
    // }
    
    return "Completed";
}

// CORRECTED VERSION - Exercise 3
function exercise3_Fixed() {
    console.log("Exercise 3 - Fixed Code");
    
    // FIX 1: Correct calculation
    function calculateSum(a, b) {
        return a + b;  // Fixed: addition instead of subtraction
    }
    
    var sum = calculateSum(5, 3);
    console.log("Sum of 5 and 3: " + sum);  // Now outputs 8
    
    // FIX 2: Correct comparison operator
    function checkEven(num) {
        return num % 2 == 0;  // Fixed: checks if remainder is 0
    }
    
    console.log("Is 4 even? " + checkEven(4));  // Now outputs true
    
    // FIX 3: Correct loop condition
    for (var i = 0; i <= 10; i++) {  // Fixed: i increments
        console.log("Loop iteration: " + i);
    }
    
    return "Completed";
}

// ============================================
// TEST FUNCTIONS (called from HTML buttons)
// ============================================
function testExercise1() {
    var output = document.getElementById("output1");
    try {
        exercise1_Fixed();
        output.innerHTML = "<span class='success'>✓ Exercise 1: Fixed code executed successfully!</span>";
    } catch (error) {
        output.innerHTML = "<span class='error'>✗ Error: " + error.message + "</span>";
    }
}

function testExercise2() {
    var output = document.getElementById("output2");
    try {
        exercise2_Fixed();
        output.innerHTML = "<span class='success'>✓ Exercise 2: Fixed code executed successfully!</span>";
    } catch (error) {
        output.innerHTML = "<span class='error'>✗ Error: " + error.message + "</span>";
    }
}

function testExercise3() {
    var output = document.getElementById("output3");
    try {
        exercise3_Fixed();
        output.innerHTML = "<span class='success'>✓ Exercise 3: Fixed code executed successfully!</span>";
    } catch (error) {
        output.innerHTML = "<span class='error'>✗ Error: " + error.message + "</span>";
    }
}

function testAllExercises() {
    console.clear();
    console.log("========== TESTING ALL EXERCISES ==========");
    console.log("");
    
    console.log("--- EXERCISE 1: SYNTAX ERRORS ---");
    try {
        exercise1_Fixed();
        console.log("✓ Exercise 1 passed");
    } catch (error) {
        console.error("✗ Exercise 1 failed: " + error.message);
    }
    console.log("");
    
    console.log("--- EXERCISE 2: RUNTIME ERRORS ---");
    try {
        exercise2_Fixed();
        console.log("✓ Exercise 2 passed");
    } catch (error) {
        console.error("✗ Exercise 2 failed: " + error.message);
    }
    console.log("");
    
    console.log("--- EXERCISE 3: LOGIC ERRORS ---");
    try {
        exercise3_Fixed();
        console.log("✓ Exercise 3 passed");
    } catch (error) {
        console.error("✗ Exercise 3 failed: " + error.message);
    }
    console.log("");
    console.log("========== ALL TESTS COMPLETED ==========");
}

// Initial message
console.log("Debug Faulty Code project loaded successfully!");
