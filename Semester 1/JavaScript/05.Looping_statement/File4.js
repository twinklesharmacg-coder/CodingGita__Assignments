// ### Part D] `Reverse` For Loop

// 1. Write a reverse `for` loop that prints all numbers from 50 down to 1 that are divisible by 3 but **not** divisible by 9.  
// Answer:
// for (let i = 50; i>=1; i--){
//     if (i%3==0 && i%9!=0){
//         console.log(i);
//     }
// }



// 2. Write a reverse `for` loop that calculates the product of all odd digits of a given number (example: 4729 → 7 × 9 = 63). 
// Answer:
 // let num = 4729
// let product = 1
// for (let i = toString(num).length; i>=1; i--){
//     if ((num%10)%2!=0){
//         product *= num%10
//     }
//     num = Math.floor(num/10)
// }
// console.log(product);



// 3. Given the string `"Programming"`, use a reverse `for` loop to create a new string that contains only the consonants in reverse order.
// Answer:
// let string = "Programming"
// let newString = ""
// for (let i = string.length-1; i>=0; i--){
//     char = string[i]
//     if (!"aeiouAEIOU".includes(char)){
//         newString+=char
//     }
// }
// console.log(newString);


// 4. Write a reverse `for` loop that prints the first 15 Fibonacci numbers in **reverse order** (starting from the 15th number down to 0).
// Answer:
// let val2 = 377
// let val1 = 233
// let numbers = ""
// numbers += val2 + " " + val1 + " "
// for (let i=15; i>2; i--){
//     let val3 = val2 - val1
//     numbers += val3 + " "
//     val2 = val1
//     val1 = val3
// }
// console.log(numbers);


// 5. Use a reverse `for` loop to check whether a given number is a palindrome by comparing digits from both ends (without converting the number to a string). 
// Answer:

// let number = 47974
// let numberCopy = number
// let numberReverse = 0
// for (let i=1; i<=Math.ceil(Math.log10(number)); i++){
//     numberReverse = numberReverse*10 + numberCopy%10
//     numberCopy = Math.floor(numberCopy/10)
// }
// if (number == numberReverse){
//     console.log("Palindrome");
// }else {
//     console.log("Not a Palindrome");
// }




// 6. Given an array `[12, 45, 7, 23, 56, 89, 34]`, use a reverse `for` loop to find the largest number that is less than 50 (do **not** use any built-in methods). 
// Answer:
// let nums = [12, 45, 7, 23, 56, 89, 34]
// let largestNum = 0
// for (let i = nums.length-1; i>=0; i--){
//     if (nums[i]>largestNum && nums[i]<50){
//         largestNum=nums[i]
//     }
// }
// console.log(largestNum);


// 7. Given an array of temperatures `[32, 28, 41, 19, 35, 27, 38]`, use a reverse `for` loop to count how many days were colder than 30°C, starting from the last day.  
// Answer:
// let count = 0
// for (let i = temps.length-1; i>=0; i--){
//     if (temps[i]<30){
//         count+=1
//     }
// }
// console.log(count);

// 8. Write a reverse `for` loop that converts a decimal number to its binary representation but prints the binary digits in reverse order (example: 13 → 1011 becomes 1101).  
// Answer:
// let number = 13
// let binary = ""
// for (let i = 0; i<= 20; i++){
//     binary += number%2
//     number = Math.floor(number/2)
//     if (number==0){
//         break
//     }
// }
// let binaryReverse = ""
// for (let i = binary.length-1; i>=0; i--){
//     binaryReverse+=binary[i]
// }
// console.log(binaryReverse);


// 9. **(Reverse For Loop + `break`)**  
// Given an array `[90, 85, 70, 95, 60, 88, 75]`, use a reverse `for` loop to find the first score (starting from the end) that is greater than 80. Print that score and its index, then stop the loop using `break`.  
// Answer:
// let scores = [90, 85, 70, 95, 60, 88, 75]
// for (let i = scores.length-1; i>=0; i--){
//     if (scores[i]>80){
//         console.log(`Score: ${scores[i]}, Index: ${i}`);
//         break
//     }
// }


// 10. **(Reverse For Loop + `continue`)**  
// Write a reverse `for` loop that prints numbers from 40 down to 1, but skips every number that is a perfect square using `continue`.
// Answer:
// for (let i=40; i>=1; i--){
//     if (i**0.5%1==0){
//         continue
//     }
//     console.log(i);
// }

// ---