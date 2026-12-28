// ## Part E] While Loop

// ### Q1. Print Numbers
// Write a `while` loop to print numbers from 1 to 10.

//Ans:
// let i=1;
// while(i<=10){
//     console.log(i);
//     i++;
// }


// ### Q2. Sum of Natural Numbers
// Write a `while` loop to calculate the sum of the first 10 natural numbers.

// Ans:
// let i=1;
// let sum=0;
// while(i<=10){
//     sum+=i;
//     i++;
// }
// console.log(sum)

// ### Q3. Multiplication Table
// Write a `while` loop to print the multiplication table of a given number from 1 to 10.

// **Example:**
// Input: 5

// Output:
// 5 x 1 = 5
// 5 x 2 = 10
// ...
// 5 x 10 = 50

// Ans:

// let num = 5;
// let i = 1;  

// while (i <= 10) {
//   console.log(`${num} x ${i} = ${num * i}`);
//   i++; 
// }


// ### Q4. Count the Digits
// Write a `while` loop to count the total number of digits in a given positive integer.

// **Example:**
// Input: 58372
// Output: 5

//Ans:

// let num = 58372; 
// let count = 0;   

// while (num > 0) {
//   num = Math.floor(num / 10); 
//   count++;                    
// }

// console.log("Total digits:", count);



// ### Q5. Reverse a Number
// Write a `while` loop to reverse the digits of a given positive integer.

// **Example:**
// Input: 12345
// Output: 54321

// Ans:
// let num=12345
// let rev=0


// while(num>0){
//    let lastDigit=num%10;
//    rev=rev*10+lastDigit;
//    num=Math.floor(num/10);
// }
// console.log(rev)




// ### Q6. Sum of Digits
// Write a `while` loop to calculate the sum of all digits of a given number.

// **Example:**
// Input: 4729
// Output: 22

let num=4729
let sum =0


// ### Q7. Print Numbers with Conditions
// Write a `while` loop to print all numbers between 1 and 100 that are divisible by both 3 and 5 but not by 7.

// ### Q8. Calculate Factorial
// Write a `while` loop to calculate the factorial of a given non-negative integer.

// **Example:**
// Input: 5
// Output: 120

// ### Q9. Check a Palindrome Number
// Write a `while` loop to check whether a given number is a palindrome without converting it into a string.

// **Example:**
// Input: 121
// Output: Palindrome number

// ### Q10. Convert Decimal to Binary
// Write a `while` loop to convert a positive decimal integer into its binary representation without using built-in methods such as `toString(2)`.

// **Example:**
// Input: 13
// Output: 1101

// ---
