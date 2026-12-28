// Section-3

//1.
// function showMotto(){
//        return "Code. Learn. Grow.";
// };

// console.log(showMotto());



//2.
// function getSemester() {
//     return 3;
// };

// let result = getSemester();

// console.log(result);



//3.

// showMessage();

// const showMessage = function() {
//     console.log("Hello Students!");
// };


// Section-4.

//1.

// function greetStudent(){
//      return "All the best for your coding journey!";
// }

// console.log(greetStudent());
// console.log(greetStudent());
// console.log(greetStudent());
// console.log(greetStudent());



//2.
// const todayFocus = function() {
//     return "Focus on functions today";
// };

// let result = todayFocus();

// console.log(result);



//3.

// function greet() {
//     return "Hello Student!";
// }

// const welcome = function() {
//     return "Welcome to JavaScript!";
// };

// console.log(greet());
// console.log(greet());


// console.log(welcome());
// console.log(welcome());






// Section-5.

// 1.
// function subtract(a,b){
//     return a-b
// }
// console.log(subtract(50,18))


//2.
// function greetUser(name){
//     return "Welcome, " + name + "!"
// }
// console.log(greetUser("Aarav"))



//3.
// function calculateArea(length, breadth) {
//     return length * breadth;
// }

// console.log(calculateArea(12, 5));
// console.log(calculateArea(8, 9));



// Section-6.


//1.

// function squareOfNumber(n) {
//     return n * n;
// }

// console.log(squareOfNumber(9));



//2.
// function isAdult(age) {
//     if (age >= 18) {
//         return true;
//     } else {
//         return false;
//     }
// }

// console.log(isAdult(17));
// console.log(isAdult(20));



//3.

// function getFullName(firstName, lastName) {
//     return firstName + " " + lastName;
// }

// console.log(getFullName("Rohit", "Sharma"));



//Section-7.

//1.
// function getTotal(m1, m2, m3) {
//     return m1 + m2 + m3;
// }

// console.log("Student 1:", getTotal(80, 75, 90));
// console.log("Student 2:", getTotal(70, 85, 65));
// console.log("Student 3:", getTotal(90, 88, 95));
// console.log("Student 4:", getTotal(60, 72, 80));


//2.
// function calculateSimpleInterest(principal, rate, time) {
//     return (principal * rate * time) / 100;
// }

// console.log(calculateSimpleInterest(5000, 5, 2));

// console.log(calculateSimpleInterest(10000, 8, 3));



//3.

// Student 1
// let a = 70;
// let b = 80;
// let c = 90;

// let average1 = (a + b + c) / 3;

// console.log("Student 1 Average:", average1);


// Student 2
// let x = 60;
// let y = 75;
// let z = 85;

// let average2 = (x + y + z) / 3;

// console.log("Student 2 Average:", average2);






// function findAverage(a, b, c) {
//     return (a + b + c) / 3;
// }

// console.log("Student 1 Average:", findAverage(70, 80, 90));

// console.log("Student 2 Average:", findAverage(60, 75, 85));






//Section-8:

//1.
// function showCity() {
//     let city = "Ahmedabad";
//     console.log(city);
// }

// showCity();

// console.log(city);


//2.
// let trainer = "CodingGita Mentor";

// function displayTrainer() {
//     console.log(trainer);
// }

// displayTrainer();

// console.log(trainer);


//3.
// function demoScope() {
//     let value = 50;
//     console.log(value);
// }

// demoScope();

// console.log(value);



// Section-9:

//1.

// function generateMessage(name, score) {

//     let result;

//     if (score >= 40) {
//         result = "Pass";
//     } else {
//         result = "Fail";
//     }

//     return name + " has scored " + score + " and the result is " + result;
// }

// console.log(generateMessage("Aarav", 65));
// console.log(generateMessage("Rahul", 30));



//2.

// function billCalculator(item1, item2, item3) {

//     let total = item1 + item2 + item3;

//     let message;

//     if (total >= 1000) {
//         message = "Discount Applied";
//     } else {
//         message = "No Discount";
//     }

//     return "Total Amount: " + total + " - " + message;
// }

// console.log(billCalculator(500, 300, 400));
// console.log(billCalculator(200, 300, 100));




//3.
// function performanceReport(student, m1, m2, m3) {

//     let total = m1 + m2 + m3;

//     let average = total / 3;

//     let remark;

//     if (average >= 80) {
//         remark = "Excellent";
//     } else {
//         remark = "Keep Improving";
//     }

//     return "Student: " + student +
//            "\nTotal: " + total +
//            "\nAverage: " + average +
//            "\nRemark: " + remark;
// }

// console.log(performanceReport("Aarav", 90, 85, 95));

// console.log(performanceReport("Rahul", 60, 70, 65));






// Section-10.

//1.
// function mainTask() {

//     function helperTask() {
//         return "Task completed successfully";
//     }

//     return helperTask();
// }

// console.log(mainTask());




//2.

// function calculateFinal(m1, m2) {

//     function getTotal() {
//         return m1 + m2;
//     }

//     let total = getTotal();

//     return "Final marks = " + total;
// }

// console.log(calculateFinal(80, 90));
// console.log(calculateFinal(60, 70));




//3.

// function studentStatus(name, marks) {

//     function getGrade() {

//         if (marks >= 80) {
//             return "A";
//         }
//         else if (marks >= 60) {
//             return "B";
//         }
//         else {
//             return "C";
//         }

//     }

//     let grade = getGrade();

//     return name + " has received grade " + grade;
// }

// console.log(studentStatus("Aarav", 90));
// console.log(studentStatus("Rahul", 70));
// console.log(studentStatus("Rohit", 45));