// This is a single line comment

/*
 This is a multi line comment
 */

 // Javascript Variables

/*
A named container used to store data that can be used later.
*/

// Declaration
// The let Keyword is used for variables that are mutable/can be changed
let userName;
let name = "Aisha"; //Variable assignment
console.log(name);
console.log(userName); //Output is undefined
userName = "Matthew";  //Variable assignment
console.log(userName)
userName = "Abigael"
console.log(userName);
// const keyword is used on immutable data
const userEmail = "tuhamaina@gmail.com"

console.log(userEmail)

// var keyword was used on mutable data
var myName = "Matthew";
myName ="Derrick"
console.log (myName)

let person1 = "Omondi"; // Variable name can end with a numerical but not start with a numerical
console.log(person1);
let _code = "Javascript"; // Cannot start with a hyphen but can start with an underscore
console.log(_code)
let myEmail; // Camel Case naming
let my_user_email; // Snake case naming
let UserProfile; //Pascal Case naming

// Primitive Data types
// Data types
// 1. Strings - text based data
let myString = "a list of character or text based data"
console.log(typeof(myString) );

// 2. Numbers - integers, decimals
let myNum = 15;
let myNum2 = 15.0;
console.log(typeof(myNum));
console.log(typeof(myNum2));

// 3. Boolean - return true or false

let num = true;
console.log(num)

// 4. Undefined - for unassigned variables

let course;
console.log(course); // Output is undefined

// 5. BigInt - Very large number
let veryLargeNumber = 93583802784243783n;
console.log(veryLargeNumber + 1n);
console.log(veryLargeNumber + 2n);

// 6. Symbol - used to create private or hidden properties
const sym1 = Symbol("id");
const sym2 = Symbol("id");

console.log(sym1 === sym2);

// Operators - Special symbols that perform operations on variables and values

// 1. Arithmetic calculations - perform arithmetic calculations
/*
+ addition (1+1)
- subtraction (1-1)
/ division (1/1)
* multiplication (1*1)
*/

// modulo - returns the remainder
let num1 = 5 % 2;
console.log(num1 +1);

let num2 = 5;
// console.log(++num2);
console.log(--num2);
console.log(num2**3);