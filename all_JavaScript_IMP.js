//"use strict";  /*treat all JS code as newer version of JS*/

//Variables and Data Types in JavaScript
var x=10; 
/*prefer not use var because it has some issues 
in block scope and functional scope*/

//null
let y=null;
console.log(`Type of y: ${typeof y}, Value of y: ${y}`);
//undefined
let z = undefined;
 let a; //both are same ;
console.log(`Type of z: ${typeof z}, Value of z: ${z}`);
console.log(``);

 //Symbol
 const sym1=Symbol("id");
 const sym2=Symbol("id");
 console.log(`sym1 === sym2: ${sym1 === sym2} type of both ->: ${typeof sym1} ${typeof sym2}`); //false because each symbol is unique
 

//String
let Name="Mohd Ammar Qureshi";
console.log(`                           |`);
console.log(`                           V`);
console.log(`                           `);

/*we use typeof operator to check the data type of variable
  and also uppercase and lowercase method to change the case of string and 
  split method to split the string into array of substrings*/

console.log(`Type of Name: ${typeof Name},   Value of Name: ${Name}`);
const Name2=Name.toUpperCase();
const Name3=Name.toLowerCase();
console.log(`Uppercase Name: ${Name2} Lowercase Name: ${Name3}`);
const numsplit =Name.split(" ");
console.log(`Split Name: ${numsplit}`);

//first character of string is at index 0
const charAt=Name.charAt(0); 
console.log(`First character of Name: ${charAt}`);

//string into number and boolean into number
const strNum="123as";
const num=Number(strNum);
console.log(`Type of num: ${typeof num}, Value of num: ${num}`);
//"123" => 123
//"123as" => NaN (Not a Number) because it contains non-numeric characters 
//true => 1 false => 0

//we use url and doing some string methods like split,includes,replace
const url="https://www.example.com";
const urlSplit=url.split(".");
console.log(`Split URL: ${urlSplit}`);
const urlIncludes=url.includes("example");
console.log(`URL includes "example": ${urlIncludes}`);
const urlReplace=url.replace("example","test");
console.log(`URL after replacement: ${urlReplace}`);
console.log(``);

//Number
let Num1=5;
console.log(`Type of Num1: ${typeof Num1}`);
let Num2=BigInt(Num1); //number => 2 to power of 53-1 also we write like this (const Num2 = 5n)
console.log(`Type of Num2: ${typeof Num2}`);
NumFixed=Num1.toFixed(2);
console.log(`Num1 with 2 decimal places: ${NumFixed}`);
const NumPrecision=70.7578.toPrecision(3);
console.log(`NumPrecision with 3 significant digits: ${NumPrecision}`);
const NumExponential=Num1.toExponential(2);
console.log(`Num1 in exponential notation with 2 decimal places: ${NumExponential}`);
const LocalNum=1000000;
console.log(`LocalNum in locale string format: ${LocalNum.toLocaleString(`en-IN`)}`);
console.log(``);

//Boolean
let isTrue=true;
console.log(`Type of isTrue: ${typeof isTrue}`);

//Random Number
const RandomNum=(Math.floor(Math.random()*10)+1);
console.log(`Random Number between 1 and 10: ${RandomNum}`);
const min=10;
const max=20;
console.log(Math.floor(Math.random()*(max-min)+min)); 

/*if i have to get input to user then use this (max-min)+min
 else (10)+10 this working fine because 10 is the range and
 10 is the starting point so it will give us number between 10 and 20)
 both are same but the first one is more flexible because
 we can change the range and starting point easily. */
 

 //Date few exaples
 console.log(``);
 let date = new Date().toISOString(); //current date and time in ISO format
 let date1 = new Date("2020-01-01").toUTCString(); //date from string in UTC format //here we dont need 0 indexed month because it is in string format
 let date2 = new Date(2020, 0, 1).getFullYear(); //month is 0-indexed
 let date3 = new Date(1577836800000).toString(); //timestamp in milliseconds for 2020-01-01
 console.log(`Current Date: ${date}`);
 console.log(`Date from string: ${date1}`);
 console.log(`Date from numbers: ${date2}`);
 console.log(`Date from timestamp: ${date3}`);
 console.log(`Day of the week,if 0 mean Sunday: ${new Date().getDay()}`);  // day of the week → 0-6 (Sunday = 0)
 console.log(`Timestamp (milliseconds since 1970-01-01): ${new Date().getTime()}`);
 let newDate = new Date();
 newDate=newDate.toLocaleString(`defualt`,{weekday:`long`,year:`numeric`,month:`long`,day:`numeric`}); //custom date format
 console.log(`Custom Date Format: ${newDate}`);
//read only 
/*console.log(now.getFullYear()); // year → 2026
console.log(now.getMonth());    // month → 0-11 (April = 3)
console.log(now.getDate());     // day → 1-31
console.log(now.getHours());    // hours
console.log(now.getMinutes());  // minutes
console.log(now.getSeconds());  // seconds
console.log(now.getTime());     // timestamp (milliseconds since 1970-01-01)
console.log(now.getTimezoneOffset()); // timezone offset in minutes
console.log(now.getDay());      // day of the week → 0-6 (Sunday = 0)
*/
// change date(value)
/*now.setFullYear(2030);
now.setMonth(0);   // January
now.setDate(15);
now.setHours(10);
now.setMinutes(30);
now.setSeconds(45);
now.setTime(1700000000000);
*/

//Primitives and Non-Primitives
/*Primitives(7): string, number, boolean, null, undefined, symbol, 
 store into stack,
 give copy of value when we change it, same reference*/

/*Non-Primitives/Reference Types: object, array, function, date, regex, map, set, weakmap, weakset 
 store into heap,
 give reference of value when we change it, different reference*/


// Array
console.log(``);
let arr=[1,2,3,4,5];
// console.log(`Type : ${typeof arr}, Value : ${arr}`);
// arr.push(6); //add element at the end of array
// console.log(`After push(6): ${arr}`);
// arr.pop(); //remove element from the end of array
// console.log(`After pop(): ${arr}`);
// arr.unshift(0); //add element at the beginning of array
// console.log(`After unshift(0): ${arr}`);
// arr.shift(); //remove element from the beginning of array
console.log(`After shift(): ${arr}`);
arr.splice(2,0,10); //add element at index 2 without removing any element
console.log(`After splice(2,0,10): ${arr}`);
arr.splice(2,1); //remove element at index 2
console.log(`After splice(2,1): ${arr}`);
arr.splice(1,3); //remove element from index 1 to 3 (3 is not included)
console.log(`After splice(1,3): ${arr}`);
arr.push(11,12,13,16);
console.log(`Edit array: ${arr}`)
const arr2=arr.slice(1,4); //slice the array from index 1 to 3 (4 is not included)
console.log(`After slice(1,4): ${arr2}, Orignal array ${arr} `);  // slice method can't change orignal array so we have to asign
arr.reverse(); //reverse the array
console.log(`After reverse(): ${arr}`);
arr.splice(1,0,15,14);
console.log(`After splice(1,0,15,14):${arr}`);
arr.splice(6,7) // now new arr is [16, 15, 14, 13, 12, 11]
arr.reverse(); // reverse again [11, 12, 13, 14, 15, 16]
arr=arr.join(', '); //convert array to string if you have to change into array
console.log(`After join(', '): ${arr} ,type of arr: ${typeof arr}`); // join method can't change orignal array so we have to asign 

/* 
   splice(2,1) or splice(2,5) this means delete items start from index 2 to item 1  or  delete items start from index 2 to item 5
   splice(2,0,3,4) this means strat from index 2 and delete 0 items and add 3,4 in index 2  orignal [0,1,2] after [0,1,2,3,4]
*/
const marvale_heros = [
  "Iron Man",
  "Spider-Man",
  "Thor",
  "Hulk",
  "Captain America",
  "Doctor Strange",
  "Black Panther",
  "Scarlet Witch"
];
const dc_heros = [
  "Batman",
  "Superman",
  "Wonder Woman",
  "Flash",
  "Aquaman",
  "Cyborg",
  "Green Lantern",
  "Shazam"
];
console.log("marvale_heros:",marvale_heros);
console.log("dc_heros:",dc_heros);
const all_new_heros = [...marvale_heros, ...dc_heros] //Spread Operator
console.log("all_new_heros",all_new_heros)

const nested_array = [1,2,3, [4,5,6],7,[8,9,[10,11]]];
console.log(nested_array)
const flat_nested_array = nested_array.flat(1); //we give depth: 1 but in array we have 2 also we use Infinity
console.log(flat_nested_array)

console.log(Array.isArray("Ammar")); //"Ammar" is a string, not an array, So it returns false
console.log(Array.from("Ammar")); //Converts string into an array of characters like [ 'A', 'm', 'm', 'a', 'r' ]
console.log(Array.from({name:"Ammar"})); //Objects are not iterable, So it returns an empty array like []

const score1 = 100;
const score2 = 200;
const score3 = 300;

console.log(Array.of(score1, score2, score3)); //Creates an array from given values

// Singleton <= With Constructer : Object literals => not Singleton
//  Object literals
const mySym = Symbol("Key1")
const user = {
  name: "Ammar",
  age: 22,
  [mySym]: "mykey1",
  location: "Nagpur",
  email: "ammar@example.com",
  isLoggedIn: true,
  lastLoginDays: ["Monday", "Friday"]
};
console.log(user.name); // Ammar
console.log(user.isLoggedIn); // false
console.log(user["email"]); // also we can get objeect property 
console.log(user[mySym])

user.email ="Ammar@gmail.com"
// Object.freeze(user); //now i can't change user.email
user.email ="Awais@gmail.com"
console.log(user);

user.greeting = function(){
  console.log(`Hello Js user`)
}
user.greeting2 = function(){
  console.log(`Hello Js user, ${this.name}`)
}
console.log(user.greeting());
console.log(user.greeting2());