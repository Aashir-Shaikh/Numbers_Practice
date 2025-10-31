//1. Variables for Number
//Q: 1

var age = 22;
console.log(age)

//Q: 2

var apples = 10;
var oranges = 15;
var total_fruits = apples + oranges;
console.log(total_fruits)

//Q: 3

var price = 1500;
var discount = 500;
var final_price = price - discount;
console.log(final_price)

//2. Variable Names (Legal & Illegal)
//Q: 4

/* let first user =  "ali";               //illegal Variables
 let @email = "example123@gmail.com";     //illegal Variables
 let 123number = 12345436542; */          //illegal Variables
 let $user = "Aashir";                    //legal Variables
 let _phone_number_ = 12345678912;        //legal Variables
 console.log($user)
 console.log(_phone_number_)

//Q5

//let first user =  "Ali";                 //Before
 let first_user =  "Ali";                 //After
 console.log(first_user)

//Q: 6

let $fullName = "Muhammad Aashir";
let _Email_ = "Example123@gmail.com";
console.log($fullName)
console.log(_Email_)

//3. Math Expressions (Basic)
//Q: 7

let nmb_1 = 2;
let nmb_2 = 4;
let $multiply = nmb_1 * nmb_2;
console.log($multiply)

//Q: 8

let _value_1 = 10;
let _value_2 = 2;
let $divide = _value_1 / _value_2;
console.log($divide)

//Q: 9

let value_1 = 46;
let value_2 = 5;
let $remainder = value_1 % value_2;
console.log($remainder)

//Q: 10

let a = 5;
let b = 10;
let c = 3;
let $answer = a + b - c;
console.log($answer)

//4. Familiar Operators
//Q: 11

let marks = 50;
let new_marks = marks + 10;
console.log(new_marks)

//Q: 12

let num1 = 10;
let num2 = 5;
let $add = num1 + num2;
let $sub = num1 - num2;
let $mult = num1 * num2;
let $div = num1 / num2;
console.log("Addition", $add)
console.log("Substraction", $sub)
console.log("Multiplication", $mult)
console.log("Division", $div)

//Q: 13

let x = 5;
let new_x = x++;
console.log(x)

//Q: 14

let y = 7;
let new_y = ++y;
console.log(new_y)

//Q: 15

let z = 10;
let new_z = z--;
console.log(z)

//Q: 16

let score = 20;
score += 5;
console.log(score)

//Q: 17

let count = 10;
count -= 3;
console.log(count)