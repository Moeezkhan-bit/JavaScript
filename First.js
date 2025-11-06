//Artimetic operators
/* let a = 5;
let b = 2;

console.log("a=",a, "b=",b,);
console.log("a + b = ", a + b);
console.log("a - b = ", a - b);
console.log("a * b = ", a * b);
console.log("a / b = ", a / b);
console.log("a % b = ", a % b);
console.log("a ** b = ", a ** b);

//Unary Operator*/

/*let a = 5;
let b = 2;
console.log("a=",a, "b=",b,);
a = a + 1 //6
a++;
console.log("a=", a);
 console.log("a++=",++a)
 console.log("a =", a)

 console.log("--a =", --a)
 console.log("a =",a)

 console.log("a-- =", a--)
 console.log("a =",a)*/

 //Assignment Operator

 /*let a = 5;
let b = 2;

a *= 4;
console.log("a =",a)*/

//comparison Operator

/*let a = 5;
let b = 5;

console.log("a ==b", a == b)*/

//logical operator

//let a = 6;
//let b = 5;

/*let cond1 =a > b;
let cond2 = a === 5*/;

//console.log("cond1 || cond2 =", a < b || a === 6)

//Conditional Statements

/*let age = 25;

if (age > 18) {
    console.log("you can vote")
}*/

/*let mode ="Dark";
let color;

if (mode === "Dark"){
color = "black";
}

if (mode === "light"){
    color = "white";
}

console.log(color);*/

/*let num = prompt("enter a number:");

if (num % 5 === 0) {
    console.log(num, "is a multiple of 5");
} else {
    console.log(num, "is Not a multiple of 5");
}*/

//Praction Question 1
/*for (let num = 0; num <= 100; num++) {
    if(num % 2 === 0)
    console.log("num =", num)
}*/

//Praction Question 2

/*let gameNum = 25;

let UserNum = prompt("Guess the game number : ");

while (UserNum != gameNum){
UserNum = prompt("You entered wrong number . Guess again : ");
}

console.log("congratulations , you entered the right number");*/

//let str = "ApnaCollege";

//Lecture 3 Arrays

/*let Friends = ["Ali" , "Aqeel" , "Hammad" , "Haris" , "Huzaifa" , "Arsal"]

for (let idx = 0; idx < Friends.length; idx++){
    console.log(Friends[idx]);
}*/

//Practice Question 1

/*let marks = [85, 97, 44, 37, 76, 60];

let sum = 0;

for (let val of marks) {
    sum += val;
}

let avg = sum / marks.length;
console.log('avg marks of the class = ${avg}');*/

/*let items = [250, 645, 300, 900, 50];

let i = 0;

for (let val of items){
    let offer = val / 10;
    items[i] = items[i] - offer;
    console.log(`value after offer = ${items[i]}`);
    i++;
}*/

/*for(let i=0; i < items.length; i++) {
    let offer = items[i] / 10;
    items[i] -= offer;
}
console.log(items);*/

/*let FoodItems = ["Apple", "Mango" , "Litchi", "Banana"];

console.log(FoodItems);
let deletedItem = FoodItems.pop();
console.log(FoodItems);
console.log("deleted", deletedItem);
console.log(FoodItems.toString())*/

/*let marvelHeroes = ["thor", "spiderman", "ironman"];
let dcHeroes = ["batman", "superman"];

let Heroes = marvelHeroes.concat(dcHeroes);
console.log(Heroes);*/

//Practice Question
//Remove..

/*let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

companies.shift();*/

//Remove & add..

/*let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

companies.splice("2", "1", "ola");*/

//Add..

/*let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

companies.push("Amazon");*/

let nums = [2, 3, 4, 5, 6,];

nums.forEach((num) => {
console.log(num * num);
})

