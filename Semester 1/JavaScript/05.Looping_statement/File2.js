// ## Part B] For Loop (Additional advanced questions)
// ---
// 1. Given an array of temperatures `[28, 32, 25, 40, 18, 35]`, use a `for` loop to count how many days were hotter than 30°C. 

//Answer:
// let temp=[28, 32, 25, 40, 18, 35]
// let count=0;

// for (i=0;i=temp.lenght-1;i++){
//     if (temp[i]>30){
//         count=+1
//     }
// }
// console.log("Dys hotter thaan 30 degree celsius",count)



// 2. Write a `for` loop that calculates the sum of all digits of a given number (example: 4729 → 4+7+2+9 = 22).  
// let num=4729;
// let numStr =String(num)
// let sum=0;
// for (let i=1; i<= numStr.length;i++){
//     let last_digit=num%10;
//     sum+=last_digit
//     num=Math.floor(num/10)
// }
// console.log(sum)


// 3. Create a `for` loop that prints only the numbers between 1 and 100 that are divisible by both 3 and 5, but not by 7.  
// 
// number=79
// for (let i=1;i<=2;i++){
//     if(number%3==0 && number%5==0 && number!=7==0){
//          console.log(number)
//         }
// }



// 4. Given the string `"JavaScript"`, use a `for` loop to create a new string that contains only the consonants (remove vowels). 
// let str="Javascript" ;
// let newStr=""
// for (let i=0;i<=str.length-1;i++){
//    if(str[i]=="a" && str[i]=="e" && str[i]=="i" && str[i]=="o" && str[i]=="u"){
//     newStr+= str[i];
//  }
// }
// console.log(newStr)



// 5. Write a `for` loop that finds the largest number in an array of positive integers without using any sorting method.  
// Answer:

// let arr = [1, 2, 3, 4, 234, 2342, 2, 18]
// let largestNumber = arr[0]
// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largestNumber) {
//         largestNumber = arr[i]
//     }
// }
// console.log(largestNumber);




// 6. Use a `for` loop to check whether a given number is a perfect number (a number equal to the sum of its proper divisors). Example: 28.  
// Answer:

// let arr = [1, 2, 3, 4, 234, 2342, 2, 18]
// let largestNumber = arr[0]
// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largestNumber) {
//         largestNumber = arr[i]
//     }
// }
// console.log(largestNumber);


// 7. Print the following series using a single `for` loop:  
//    `1 2 4 8 16 32 64 128` 

// Answer:
// let bag = ""
// for (let i = 0; i <= 7; i++) {
//     bag += 2 ** i + " "
// }
// console.log(bag);



// 8. Write a `for` loop that prints the first 20 Fibonacci numbers (starting with 0 and 1).
// Answer:
// let val1 = 0
// let val2 = 1
// let bag = "0 1 "
// for (let i = 3; i <= 20; i++) {
//     val3 = val1 + val2
//     bag += val3 + " "
//     val1 = val2
//     val2 = val3
// }
// console.log(bag);



// 9. Given an array of student scores `[45, 78, 90, 32, 56, 88]`, use a `for` loop to calculate the average and also count how many students scored above the average.  
// Answer:
// let scores = [45, 78, 90, 32, 56, 88]
// let total = 0
// let count = 0
// for (let i = 0; i < scores.length; i++) {
//     total += scores[i]
// }
// let avg = total / scores.length
// console.log("Average:", avg);
// for (let i = 0; i < scores.length; i++) {
//     if (avg < scores[i]) {
//         count++
//     }
// }
// console.log("Count:", count);




// 10. Write a `for` loop that converts a decimal number to its binary representation (without using built-in methods like `toString(2)`).

// ### Note: Question No. 8 & 10 are optional from above.

// ---
// let num = 13
// let numCopy = num
// let binary = ""
// for (let i=0; true; i++){
//     binary = numCopy%2 + binary
//     numCopy = Math.floor(numCopy/2)
//     if (numCopy == 0){
//         break
//     }
// }
// console.log(binary);
