// ### Part E] `Nested For Loop` Questions


// 1. Print the following right-triangle number pattern using nested `for` loops (without hard-coding any row):
// ```
// 1
// 2 3
// 4 5 6
// 7 8 9 10
// ```
// Answer:

// let num = 1
// for (let i=1; i<=4; i++){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         bag += num + " "
//         num++
//     }
//     console.log(bag);
// }

// 2. Print the following right-triangle number pattern using nested `for` loops (without hard-coding any row):
// ```
// 1
// 2 2
// 3 3 3
// 4 4 4 4
// ```
// Answer:
// for (let i=1; i<=4; i++){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         bag += i + " "
//     }
//     console.log(bag);
// }

// 3. Print the following right-triangle number pattern using nested `for` loops (without hard-coding any row):
// ```
// 1
// 2 3
// 4 5 6
// 7 8 9 10
// ```
// Answer:
// let num = 1
// for (let i=1; i<=4; i++){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         bag += num + " "
//         num++
//     }
//     console.log(bag);
// }


// 4. Print the following pattern using nested `for` loops (without hard-coding any row):
// ```
// * * * *
// *     *
// *     *
// * * * *
// ```
// Answer:
// let num = "*"
// for (let i=1; i<=4; i++){
//     let bag = ""
//     for (let j=1; j<=4; j++){
//         if (i==1 || j==1 || j==4 || i==4){
//             bag += num
//         }else{
//             bag+=" "
//         }
//         bag+=" "
//     }
//     console.log(bag);
// }

// 5. Print the following right-triangle number pattern using nested `for` loops (without hard-coding any row):
// ```
// #
// $ $
// # # #
// $ $ $ $
// # # # # #
// $ $ $ $ $ $
// ```

// Answer:
// for (let i=1; i<=6; i++){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         if (i%2!=0){
//             bag += "# "
//         }else{
//             bag += "$ "
//         }
//     }
//     console.log(bag);
// }

// 6. Print the following right-triangle alphabet pattern using nested `for` loops (without hard-coding any row):
// ```
// A
// A B
// A B C
// A B C D
// A B C D E
// ```
// Answer:
// for (let i=1; i<=5; i++){
//     let bag = ""
//     for (let j=65; j<65+i; j++){
//         bag +=String.fromCharCode(j) + " "
//     }
//     console.log(bag);
// }


// 7. Print this hollow right-triangle star pattern using nested loops:
// ```
// *
// * *
// *   *
// *     *
// * * * * *
// ```
// Answer:
// let num = "*"
// for (let i=1; i<=5; i++){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         if (i==1 || j==1 || j==i || i==5){
//             bag += num
//         }else{
//             bag+=" "
//         }
//         bag+=" "
//     }
//     console.log(bag);
// }


// 8. Print the following reverse right-angle star pattern using nested `for` loops:
// ```
// *****
// ****
// ***
// **
// *
// ```
// Answer:
// for (let i=5; i>=1; i--){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         bag+="*"
//     }
//     console.log(bag);
// }


// 9. Print the following reverse right-angle pattern where each row contains the row number repeated, using nested loops:
// ```
// 5 5 5 5 5
// 4 4 4 4
// 3 3 3
// 2 2
// 1
// ```
// Answer:
// for (let i=5; i>=1; i--){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         bag+= i + " "
//     }
//     console.log(bag);
// }


// 10. Print this reverse right-angle number pattern using nested `for` loops:
// ```
// 1 2 3 4 5
// 1 2 3 4
// 1 2 3
// 1 2
// 1
// ```
// Answer:
// for (let i=5; i>=1; i--){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         bag+= j + " "
//     }
//     console.log(bag);
// }


// 11. Print the following reverse right-angle pattern of consecutive numbers using nested loops:
// ```
// 15 14 13 12 11
// 10  9  8  7
//  6  5  4
//  3  2
//  1
// ```
// Answer:
// let num = 15
// for (let i=5; i>=1; i--){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         bag += num + " "
//         num--
//     }
//     console.log(bag);
// }


// 12. Print this reverse right-angle hollow star pattern (only the borders should have stars) using nested `for` loops:
// ```
// * * * * *
// *     *
// *   *
// * *
// *
// ```
// Answer:
// for (let i=5; i>=1; i--){
//     let bag = ""
//     for (let j=1; j<=i; j++){
//         if (i==1 || j==1 || j==i || i==5){
//             bag += "* "
//         }else{
//             bag+="  "
//         }
//     }
//     console.log(bag);
// }


// 13. Using nested `for` loops, print a 5×5 square of stars (`*`) but skip printing a star whenever the row number equals the column number (i.e., leave the main diagonal empty).
// Answer:
// for (let i=1; i<=5; i++){
//     let bag = ""
//     for (let j=1; j<=5; j++){
//         if(i==j){
//             bag+=" "
//             continue
//         }
//         bag += "*"
//     }
//     console.log(bag);
// }


// 14. Write nested `for` loops that print the multiplication table of numbers from 1 to 5, but only show the products that are even. (Each table should start on a new line.)
// Answer:
// for (let i=1; i<=5; i++){
//     let bag = ""
//     for (let j=1; j<=10; j++){
//         if ((i*j)%2==0){
//             bag += i*j + " "
//         }
//     }
//     console.log(bag);
// }


// 15. Write a program to print a symmetric number palindrome pyramid on each row.

// ```
//     1
//   1 2 1
// 1 2 3 2 1
// ```
// ----

// Answer:
// for (let i=1; i<=3; i++){
//     let bag = ""
//     for (let j=3-i; j>=1;j--){
//         bag+= "  "
//     }
//     for (let j=1; j<=i; j++){
//         bag += j + " "
//     }
//     for (let j=i; j>1; j--){
//         bag += (j-1) + " "
//     }
//     console.log(bag);
// }

