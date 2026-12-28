// ### Part C-a] `break` inside a  `for` Loop

// 1. Write a `for` loop that searches for the first occurrence of the number 7 in an array. As soon as it finds 7, print its index and stop the loop using `break`.

// Answer:
// let arr = [1, 2, 3, 4, 5, 6, 7, 7, 8, 4, 43, 4];
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] == 7) {
//         console.log(i);
//         break
//     }
// }


// 2. Simulate a simple password checker: keep asking the user for a password (using a `for` loop that runs maximum 5 times). If the correct password is entered, print “Access granted” and `break`. If all 5 attempts fail, print “Account locked”. 

// Answer:
// let correctPassword = "1234@correct"
// let enteredPassword = "1234@incorrect"
// attempt = 1
// for (let i = 1; i <= 5; i++) {
//     console.log("Enter Password: ");
//     if (correctPassword == enteredPassword) {
//         console.log("Access granted");
//         break
//     } else if (attempt == 5) {
//         console.log("Account locked");
//         break
//     }
//     attempt += 1
// }


// 3. Write a `for` loop that adds numbers from 1 onwards until the sum exceeds 100. Print the last number that was added before the sum crossed 100 and stop using `break`.  

// Answer:
// let total = 0
// for (let i = 1; i <= 100; i++) {
//     total += i
//     if (total > 100) {
//         console.log(i);
//         break
//     }
// }



// 4. Given an array of names, use a `for` loop to find the first name that starts with the letter “S”. Print that name and immediately stop the loop with `break`. 
 // Answer:
 // let names = ["Fsd", "Asdas", "Sadeds", "Syrameof"]
// for (let i = 0; i < names.length; i++) {
//     if (names[i].startsWith("S", 0)) {
//         console.log(names[i]);
//         break
//     }
// }



// 5. Create a `for` loop that prints numbers from 1 to 50. Stop completely (`break`) as soon as you encounter a number that is both a perfect square and greater than 20.

// Answer:
// for (let i = 1; i <= 50; i++) {
//     if (i > 20 && (i ** 0.5) % 1 == 0) {
//         break
//     }
//     console.log(i);
// }


// ---

// ### Part C-b] `continue` inside a `for` Loop

// 1. Print all numbers from 1 to 30, but skip every number that is divisible by 4 using `continue`. 

// Answer:
// for (let i = 1; i <= 30; i++) {
//     if (i % 4 == 0) {
//         continue
//     }
//     console.log(i);
// }


// 2. Given an array of mixed positive and negative numbers, use a `for` loop with `continue` to calculate the sum of only the positive numbers.  
// Answer:
// let numbers = [12, -7, 25, -3, 0, -18, 9, -1, 34, -22];
// let total = 0
// for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] < 0) {
//         continue
//     }
//     total += numbers[i]
// }
// console.log(total);



// 3. Write a `for` loop that prints every character of the string `"Hello World"`, but skips all spaces using `continue`.  
// Answer:
// let string = "Hello World"
// for (let i = 0; i < string.length; i++) {
//     if (string[i] == " ") {
//         continue
//     }
//     console.log(string[i]);
// }




// 4. Print the multiplication table of 6 from 1 to 12, but skip the rows where the product is divisible by 5 (use `continue`).

// Answer:
// for (let i = 1; i <= 12; i++) {
//     if ((6 * i) % 5 == 0) {
//         continue
//     }
//     console.log(`6 x ${i} = ${6 * i}`);
// }



// 5. Given an array of ages `[12, 18, 25, 15, 30, 17, 22]`, use a `for` loop with `continue` to print only the ages of people who are eligible to vote (age ≥ 18).

// Answer:
// let ages = [12, 18, 25, 15, 30, 17, 22]
// for (let i = 0; i < ages.length; i++) {
//     if (ages[i] < 18) {
//         continue
//     }
//     console.log(ages[i]);
// }
