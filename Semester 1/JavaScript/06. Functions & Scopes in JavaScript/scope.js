// Section-1:

//1.
// var city = "Surat";
// function display() {
//     var country = "India";
//     console.log(city);
//     console.log(country);
// }
// display();

// Ans:
// varaible in global scope  = city
// varaible declared inside function =country
// yes , both variables can be accessed inside  display()



//2.
// var price = 500;
// function calculate() {
//     var tax = 50;
//     console.log(price + tax);
// }
// calculate();
// console.log(price);


// Ans:
// 550
// 500


//3.
// var college = "ABC College";
// function student() {
//     var name = "Rahul";
//     var age = 20;
// }
// function teacher() {
//     var subject = "JavaScript";
// }


//Ans:
// college: global scope
// name,age,subject: functional scope



//4.

// function first() {
//     var number = 100;
// }
// function second() {
//     console.log(number);
// }
// first();
// second();


//Ans:
// - Here, number is declared inside the first() function.
// - So, number is a local variable.
// - It can only be accessed inside the first() function.
// - But number is not declared inside second() or in the global scope.
// - Therefore, JavaScript cannot find the variable.
// -Hence, ReferenceError: number is not defined



//5.

// let globalVar = "I am a global variable";

// function displayVariables() {
//     let localVar = "I am a local variable";

//     console.log(globalVar);
//     console.log(localVar);
// }

// displayVariables();

// console.log(globalVar);



//6.
// var game = "Cricket";
// function play() {
//     console.log("I like " + game);
// }
// play();
// console.log(game);


// output:
// I like Cricket
// Cricket


//7.

// var language = "English";
// function showLanguage() {
//     console.log(language);
// }
// function changeLanguage() {
//     language = "Gujarati";
// }
// showLanguage();
// changeLanguage();
// showLanguage();
// console.log(language);



//8.
// function displayMarks() {
//     console.log(marks);
// }
// var marks = 75;
// displayMarks();

//Ans:
// yes
// correct:
// var marks = 75;
// function displayMarks() {
//     console.log(marks);
// }
// displayMarks();


//9.
// var color = "Red";
// function showColor() {
//     var message = "Favorite color: ";
//     console.log(message + color);
// }
// showColor();
// console.log(color);
// console.log(message);



// output:
// message is not a global variable so can't be accessed thereby causing error.

















// Q10
// let school = "Sunrise School";
// function showSchool() {
//     console.log(school);
// }
// function updateSchool() {
//     school = "Green Valley School";
// }
// showSchool();
// updateSchool();
// showSchool();
// console.log(school);
// [-----------------------------------------------------------------------------]
// Q11
// Output: 300
// console.log(first) -> ReferenceError: first is function-scoped
// [-----------------------------------------------------------------------------]
// Q12
// ReferenceError: salary is not defined (function-scoped)
// [-----------------------------------------------------------------------------]
// Q13
// Output: 25, 15
// Local var number shadows global, doesn't change it
// [-----------------------------------------------------------------------------]
// Q14
// Output: 50, 50
// Yes, new local variable created each call
// No, local variable not accessible after function finishes
// [-----------------------------------------------------------------------------]
// Q15
// function calculateArea() {
//     let length = 8;
//     let width = 4;
//     console.log(length * width);
// }
// calculateArea();
// [-----------------------------------------------------------------------------]
// Q16
// Output: Success
// var has no block scope, hoisted to function/global scope
// [-----------------------------------------------------------------------------]
// Q17
// Output: 2
// var doesn't have block scope, inner declaration overwrites outer

// Q18
// Output: End
// No, standalone block does not create separate scope for var
// [-----------------------------------------------------------------------------]
// Q19
// Output: undefined
// var declaration hoisted but assignment doesn't execute (condition false)
// [-----------------------------------------------------------------------------]
// Q20
// if (true) {
//     let secret = "Hidden";
// }
// console.log(secret); // ReferenceError
// let has block scope, secret not accessible outside if block
// [-----------------------------------------------------------------------------]
// Q21
// Output: 2, 4, 6, Final: 8
// var has no block scope, number accessible after loop
// [-----------------------------------------------------------------------------]
// Q22
// Output: 1, 2, 3, Count: 4
// Loop's var count overwrites original count
// [-----------------------------------------------------------------------------]
// Q23
// Output: 5, 4, 3, After loop: 2
// Yes, i accessible after loop (var has no block scope)
// [-----------------------------------------------------------------------------]
// Q24
// Output: Item: 1, Item: 2, Item: 3, Last item: 4
// No error. item is 4 after loop ends
// [-----------------------------------------------------------------------------]
// Q25
// for (let step = 1; step <= 4; step++) {
//     console.log(step);
// }
// console.log(step); // ReferenceError
// let has block scope, step not accessible outside loop
// [-----------------------------------------------------------------------------]
// Q26
// Output: 10, 20, 30, Final: 4
// number is function-scoped, accessible after loop but not outside function
// [-----------------------------------------------------------------------------]
// Q27
// Output: 60, 70, 80, 90
// console.log(marks) outside function -> ReferenceError (function-scoped)
// [-----------------------------------------------------------------------------]
// Q28
// Output: 5, 6, 7, Final value: 8
// Loop executes 3 times
// [-----------------------------------------------------------------------------]
// Q29
// console.log(i) -> ReferenceError: i is function-scoped inside calculate()
// Order matters: i doesn't exist in outer scope
// [-----------------------------------------------------------------------------]
// Q30
// function printNumbers() {
//     for (let num = 1; num <= 5; num++) {
//         console.log(num);
//     }
//     console.log(num);
// }
// printNumbers();
// console.log(num); // ReferenceError (function-scoped)
// [-----------------------------------------------------------------------------]
// Q31
// Output: undefined, 90
// var declaration hoisted, assignment stays in place
// [-----------------------------------------------------------------------------]
// Q32
// Output: undefined, 20
// Local var a shadows global a, hoisted as undefined inside function
// [-----------------------------------------------------------------------------]
// Q33
// Output: undefined, undefined, 100, 200
// First two are hoisted declarations (undefined), last two after assignment
// [-----------------------------------------------------------------------------]
// Q34
// Output: undefined, 50
// Hoisted: var total; -> undefined, then total = 50 -> 50
// [-----------------------------------------------------------------------------]
// Q35
// Output: undefined, 100
// Local var price hoisted inside function, shadows global price
// Global price remains unchanged
// [-----------------------------------------------------------------------------]
// Q36
// sayHello();
// function sayHello() {
//     console.log("Hello from CodingGita");
// }
// Function declarations are fully hoisted (name + body)
// [-----------------------------------------------------------------------------]
// Q37
// display2();
// function display2() {
//     console.log("Function is hoisted completely");
// }
// Unlike var (only declaration hoisted), function declarations hoisted entirely
// [-----------------------------------------------------------------------------]
// Q38
// greet() -> TypeError: greet is not a function
// var greet hoisted as undefined, calling undefined as function throws TypeError
// var greet = function() {
//     console.log("Hi");
// };
// greet();
// [-----------------------------------------------------------------------------]
// Q39
// console.log(typeof myFunc); // Output: function
// function myFunc() {
//     return "I am hoisted";
// }
// console.log(myFunc()); // Output: I am hoisted
// [-----------------------------------------------------------------------------]
// Q40
// showWelcome();
// var welcomeMsg = "Welcome to CodingGita!";
// function showWelcome() {
//     console.log(welcomeMsg); // Output: undefined
// }
// Function hoisted fully, but var welcomeMsg only declaration hoisted
// [-----------------------------------------------------------------------------]
// Q41
// Output: 2025, CSE, CodingGita
// Scope chain: batch -> department -> global
// [-----------------------------------------------------------------------------]
// Q42
// Output: I am global, I am outer
// console.log(innerVar) -> ReferenceError: not found in any scope
// [-----------------------------------------------------------------------------]
// Q43
// Output: 1 2 3
// All accessible via scope chain: a(global), b(level1), c(level2)
// [-----------------------------------------------------------------------------]
// Q44
// Output: first, global
// Scope chain looks up from innermost to outermost
// [-----------------------------------------------------------------------------]
// Q45
// (function() {
//     let country = "India";
//     function state() {
//         let stateName = "Gujarat";
//         function city() {
//             let cityName = "Surat";
//             console.log(cityName);
//             console.log(stateName);
//             console.log(country);
//         }
//         city();
//     }
//     state();
// })();
// [-----------------------------------------------------------------------------]
// Q46
// Output: 90, 50
// Shadowing: local variable with same name hides outer variable within that scope
// [-----------------------------------------------------------------------------]
// Q47
// Output: Local Name, Global Name
// No, local variable doesn't change global, only shadows it inside function
// [-----------------------------------------------------------------------------]
// Q48
// Output: 20, 20
// Without var, modifies the outer variable instead of creating local one
// [-----------------------------------------------------------------------------]
// Q49
// Output: Inside: Red, Outside: Blue
// [-----------------------------------------------------------------------------]
// Q50
// (function() {
//     let marks = 70;
//     function showMarks() {
//         let marks = 95;
//         console.log("Inside function:", marks);
//     }
//     showMarks();
//     console.log("Outside function:", marks);
// })();
// [-----------------------------------------------------------------------------]
// Q51
// Output: Jenil, Kartik Sir
// teacher and student not accessible outside outer()
// [-----------------------------------------------------------------------------]
// Q52
// Output: Parent, Child, Grandchild
// [-----------------------------------------------------------------------------]
// Q53
// inner() outside outer() -> ReferenceError
// inner is scoped inside outer, must be called from within
// [-----------------------------------------------------------------------------]
// Q54
// Output: Hello students
// Closure: inner function retains access to outer function's variables
// [-----------------------------------------------------------------------------]
// Q55
// function studentInfo() {
//     let name = "Apoorv";
//     let course = "JavaScript";
//     function display() {
//         console.log(name);
//         console.log(course);
//     }
//     display();
// }
// studentInfo();
// [-----------------------------------------------------------------------------]
// Q56
// Output: 100
// Missing var creates accidental global variable
// [-----------------------------------------------------------------------------]
// Q57
// Output: 20
// Beginners expect error thinking if-block creates scope, but var ignores block scope
// [-----------------------------------------------------------------------------]
// Q58
// Output: undefined
// No ReferenceError, var declaration hoisted, value undefined until assigned
// [-----------------------------------------------------------------------------]
// Q59
// Output: 20
// var allows re-declaration, can cause accidental overwrites
// [-----------------------------------------------------------------------------]
// Q60
// function calculateFixed() {
//     let total = 0;
//     for (let i = 1; i <= 5; i++) {
//         total = total + i;
//     }
//     console.log(total);
// }
// calculateFixed();
// console.log(total); // ReferenceError (properly scoped now)
// [-----------------------------------------------------------------------------]