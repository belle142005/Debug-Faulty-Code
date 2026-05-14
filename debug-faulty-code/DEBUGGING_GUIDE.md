# Debug Faulty Code - Learning Guide

## Project Overview
This project contains three exercises with different types of errors to help you practice debugging techniques:
- Exercise 1: Syntax Errors
- Exercise 2: Runtime Errors  
- Exercise 3: Logic Errors

---

## EXERCISE 1: SYNTAX ERRORS

### What are Syntax Errors?
Syntax errors are mistakes in the code's structure that prevent the code from running at all. The JavaScript interpreter cannot parse the code.

### Errors Found:

#### Error 1.1: Missing Closing Parenthesis
**Faulty Code:**
```javascript
console.log("Exercise 1 - Faulty Code"
```
**Issue:** Missing closing parenthesis `)` after the string.

**Fixed Code:**
```javascript
console.log("Exercise 1 - Faulty Code");
```
**Solution:** Add the closing parenthesis and semicolon.

---

#### Error 1.2: Missing Semicolons (Style Issue)
**Faulty Code:**
```javascript
var message = "Hello World"
var number = 42
```
**Issue:** Missing semicolons at the end of statements (less critical but best practice).

**Fixed Code:**
```javascript
var message = "Hello World";
var number = 42;
```
**Solution:** Add semicolons at the end of each statement.

---

#### Error 1.3: Missing Closing Brace
**Faulty Code:**
```javascript
if (number > 40) {
    console.log("Number is greater than 40")
// Missing closing brace
```
**Issue:** The `if` statement block is not closed with a `}`.

**Fixed Code:**
```javascript
if (number > 40) {
    console.log("Number is greater than 40");
}
```
**Solution:** Add the closing brace `}` to complete the block.

---

## EXERCISE 2: RUNTIME ERRORS

### What are Runtime Errors?
Runtime errors occur during program execution. The code is syntactically correct but fails when JavaScript tries to execute it.

### Errors Found:

#### Error 2.1: Accessing Undefined Variable
**Faulty Code:**
```javascript
var result = undefinedVariable + 10;
console.log(result);
```
**Issue:** `undefinedVariable` has not been declared or initialized.

**Error Message:** `ReferenceError: undefinedVariable is not defined`

**Fixed Code:**
```javascript
var undefinedVariable = 15;
var result = undefinedVariable + 10;
console.log("Result: " + result);
```
**Solution:** Initialize the variable before using it.

---

#### Error 2.2: Calling Methods on Null/Undefined
**Faulty Code:**
```javascript
var obj = null;
obj.property = "value";
```
**Issue:** Trying to set a property on a `null` object.

**Error Message:** `TypeError: Cannot set property 'property' of null`

**Fixed Code:**
```javascript
var obj = {};
obj.property = "value";
console.log("Object property: " + obj.property);
```
**Solution:** Initialize `obj` as an empty object `{}` instead of `null`.

---

#### Error 2.3: Calling Non-Function as Function
**Faulty Code:**
```javascript
var notAFunction = 42;
notAFunction();
```
**Issue:** Trying to call a number as if it were a function.

**Error Message:** `TypeError: notAFunction is not a function`

**Fixed Code:**
```javascript
var notAFunction = 42;
console.log("Number value: " + notAFunction);
```
**Solution:** Use the variable correctly without trying to call it as a function.

---

## EXERCISE 3: LOGIC ERRORS

### What are Logic Errors?
Logic errors are mistakes in the program's algorithm or reasoning. The code runs without error messages but produces incorrect results.

### Errors Found:

#### Error 3.1: Wrong Operator in Calculation
**Faulty Code:**
```javascript
function calculateSum(a, b) {
    return a - b;  // Wrong operator!
}

var sum = calculateSum(5, 3);
console.log("Sum of 5 and 3: " + sum);  // Outputs: 2 (incorrect)
```
**Issue:** Using subtraction operator `-` instead of addition operator `+`.

**Expected Result:** 5 + 3 = 8
**Actual Result:** 5 - 3 = 2

**Fixed Code:**
```javascript
function calculateSum(a, b) {
    return a + b;  // Correct operator
}

var sum = calculateSum(5, 3);
console.log("Sum of 5 and 3: " + sum);  // Outputs: 8 (correct)
```
**Solution:** Change the operator from `-` to `+`.

---

#### Error 3.2: Wrong Comparison Operator
**Faulty Code:**
```javascript
function checkEven(num) {
    return num % 2 == 1;  // Wrong comparison
}

console.log("Is 4 even? " + checkEven(4));  // Outputs: false (incorrect)
```
**Issue:** Checking if remainder equals 1 (which means odd), not 0 (which means even).

**Logic:** A number is even if `num % 2 == 0`, not if `num % 2 == 1`

**Fixed Code:**
```javascript
function checkEven(num) {
    return num % 2 == 0;  // Correct comparison
}

console.log("Is 4 even? " + checkEven(4));  // Outputs: true (correct)
```
**Solution:** Change the comparison from `== 1` to `== 0`.

---

#### Error 3.3: Infinite Loop (Commented Out)
**Faulty Code:**
```javascript
for (var i = 0; i <= 10; i--) {  // Decrementing but checking i <= 10
    console.log(i);
}
```
**Issue:** 
- Loop initializes `i = 0`
- Condition checks `i <= 10` (true)
- But then decrements `i--` (i becomes -1, -2, -3, ...)
- The condition `i <= 10` will always be true
- This creates an infinite loop and freezes the browser

**Fixed Code:**
```javascript
for (var i = 0; i <= 10; i++) {  // Increment instead of decrement
    console.log("Loop iteration: " + i);
}
```
**Solution:** Change `i--` to `i++` to properly increment the counter.

---

## Debugging Techniques Used

### 1. Browser Developer Tools
- **Open:** Press `F12` or right-click → "Inspect"
- **Console Tab:** View error messages and console.log() output
- **Debugger Tab:** Set breakpoints and step through code

### 2. Console Logging
- Use `console.log()` to print variable values at different points
- Use `console.error()` for error messages
- Use `console.clear()` to clear the console

### 3. Error Recognition
- **Red text in console:** Errors that stopped execution
- **Yellow text in console:** Warnings (code still runs)
- **Black text in console:** Log messages from console.log()

### 4. Testing Strategy
- Test each fixed function individually
- Use browser console to inspect values
- Verify output matches expected results
- Test edge cases and different input values

---

## How to Use This Project

### 1. Open in Browser
- Navigate to: `http://localhost/magalang/debug-faulty-code/index.html`

### 2. Test Individual Exercises
- Click the buttons to test each exercise
- Check the output below each button
- Open browser console (F12) to see detailed logs

### 3. Review the Code
- Open `script.js` to see the faulty and fixed versions
- Compare the two versions side by side
- Understand the differences

### 4. Practice
- Try to identify errors in the faulty code before reading the fixes
- Create your own faulty code examples
- Practice debugging with the browser's developer tools

---

## Key Takeaways

| Error Type | Detection | Fix |
|-----------|-----------|-----|
| **Syntax Errors** | Browser won't run the code | Check brackets, parentheses, semicolons |
| **Runtime Errors** | Error message in console | Initialize variables, check null/undefined |
| **Logic Errors** | Code runs but wrong results | Check algorithm, operators, conditions |

---

## Next Steps

1. ✓ Study each error type
2. ✓ Understand the causes
3. ✓ Learn the fixes
4. ✓ Practice identifying similar errors
5. ✓ Create your own debugging challenges
