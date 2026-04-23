// // Laptop Keys
// //  [shift+alt+(uperarrow or lowwerarrow)]  for copy
// // [alt+(uperarrow or lowwerarrow)] for line move
// // [ctrl+L] for clear terminal but not proper clear
// // [ctrl+shift+'] for open new terminal

// //Objects
// // Singleton <= With Constructer : Object literals => not Singleton
// //  Object literals
// const mySym = Symbol("Key1")
// const user = {
//   name: "Ammar",
//   agstr
//   [mySym]: "mykey1",
//   location: "Nagpur",
//   email: "ammar@example.com",
//   isLoggedIn: true,
//   lastLoginDays: ["Monday", "Friday"]
// };
// // console.log(user.name); // Ammar
// // console.log(user.isLoggedIn); // false
// // console.log(user["email"]); // also we can get objeect property 
// // console.log(user[mySym])

// // user.email ="Ammar@gmail.com"
// // //Object.freeze(user); //now i can't change user.email
// // //user.email ="Awais@gmail.com"
// // console.log(user);

// // user.greeting2 = function(){
// //   console.log(`Hello Js user, ${this.name}`) //Hello Js user, Ammar
// // }
// // console.log(user.greeting2());

// const obj1 = {1: "a", 2: "b"}
// const obj2 = {3: "a", 4: "b"}
// const obj3 = {5: "a", 6: "b"}

// // const obj4 = {obj1, obj2} //OutPut: { obj1: { '1': 'a', '2': 'b' }, obj2: { '3': 'a', '4': 'b' } }
// let obj4 = Object.assign({},obj1,obj2,obj3);// most of the time we use const but have don't have to write new variable so i use let now i can change
// // { '1': 'a', '2': 'b', '3': 'a', '4': 'b', '5': 'a', '6': 'b' } 
// // //assign into {} if we don't use {} so its assign into fitst object (obj1,obj2,obj3) //obj4=obj3
//  obj4 = {...obj1,...obj2,...obj3} // output: same as Object assign
// console.log(obj4)

// const regularUser ={
//    email: "ammarQ@gmail.com",
//    username: {
//     fullname: {
//       firstname: "Ammar",
//       lastname: "Qureshi"
//     }
//    }
// }
// console.log(regularUser.username.fullname.firstname)
// /* console regulerUser.username: 
// { firstname:'Ammar',lastname: 'Qureshi' }
// }*/

// const users = {
//     name: "John",
//     age: 28,
//     location: "Delhi",
//     email: "john@example.com",
//     isLoggedIn: true,
//     lastLoginDays: ["Tuesday", "Thursday"]
// }
// console.log(Object.keys(users));//[ 'name', 'age',...]
// console.log(Object.values(users));//['John',28,...]
// console.log(Object.entries(users));//[[ 'name', 'John' ]['age', 28] ...],
// console.log(users.hasOwnProperty(`ISLOGGEDIN`)); //OutPut: true --> if we write `ISLOGGEDIN` then OutPut: false

// const course = { //Object Destructuring
//   coursename: "MCA_NEW",
//   sem_price: "13000",
//   university: "IGNOU"
// }
// const {university} = course; //👉 Destructuring = extracting values from an array or object and storing them directly into variables this is destructuring
// console.log(university); 
// // Rename Variables like const {university: onlineunversity} = course


// //Function 
// // function addTwoNumbers(num1,num2){ //this is (n1,n2) paramerters
// //   console.log(num1+num2)
// // } 

// // function addTwoNumbers(num1,num2){
// //   let result = num1+num2;
// //   return result;
// //   console.log("Ammar") //ye output nahi dega q ki after return ye kuch nahi deta
// //}

// function addTwoNumbers(num1,num2){
//   return num1+num2;
// }
// console.log(addTwoNumbers(2,3)); //if we don't give arrguments so output is NaN

// function loginUserMessage(username){ //ager hame undefine nahi hona to (username="Qureshi") ye de sakte hai agger user khali bhi chod de ga to undifine nahi ata
//   if (username === undefined) {  // also  if(!username){}
//     console.log("Please enter a username");
//     return // if use return then [{username}just logged in] can't print
//   }
//   return `${username} just logged in`
// }
// console.log(loginUserMessage())

// //if i don't know how much argument user give so we use [...rest] opreter
// function claculateCartPrice(...number){
//   return number
// }
// console.log(claculateCartPrice(200,300,400))

// const user1={
//   uname: "Ammar Qureshi",
//   hrprice: 199
// }
// // how to pass object into functon  
// function handleObject(anyobject){
//   console.log(`Username is ${anyobject.uname} and hrs price ${anyobject.hrprice}`);
// }
// handleObject(user1); // aslo we write object here handleObject({uname:"Ammar", hrprice: 199})

// const myNewArray =[200,300,400,500]
// //how to pass array into function
// function returnSecondValue(getArray){
//   return getArray[1]  
// }
// console.log(returnSecondValue(myNewArray));

// console.log('====================================');
// console.log();
// console.log('====================================');

// //Function
// //Immedialtely Invoked function Expressions (IIFE)

// (function Qureshi(){
//   // IIFE methode 
//   console.log(`DB Connected`);
// })(); // in call method we give a argument 

// ((name)=>{
//   console.log(`DB Connected: ${name}`);
// })("Qureshi");
// ((parameter)=>{parameter==""?console.log(parameter):console.log("you not have any arguments..")})("here a argument"); //arrow (IIFE) with Ternary Operator
// console.log('====================================');
// console.log();
// console.log('====================================');

// // Nullish Coalescing Operator (??): null undefined
// let value1;
// value1 = undefined ?? `YOU DONT GIVE VALUE ONLY VERIABLE WE SEE value:${value1}?`
// console.log(value1);

// console.log('====================================');
// console.log();
// console.log('====================================');

// // LOOPS 
// const userEmail = ["ammarq@ai.com","awais@gmail.com",]
// if (userEmail.length===0) { //for array
//   console.log(`Array is empty`);
// }
// else   console.log(`Array lenght : ${userEmail.length} Array : `,userEmail);

// const emptyobj={}
// if (Object.keys(emptyobj).length===0) { //for object make array with (Object.keys(variable)) then we can user [length]
//     console.log(`Object is empty`);
// }

// //for foreach forin forof  with (int,string),array,object
// let objloop={1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,10:10}
// for (let i = 1; i <= Object.keys(objloop).length; i++) {
//   if (i==1) {
//     continue
//   }
//    console.log('====================================');
//    console.log();
//    console.log('====================================');
//    console.log();
//    console.log(`Outer loop value ${i}`);
//    console.log();
   
//   for (let j = 1; j <= Object.keys(objloop).length; j++) {    
//     console.log(`Inner loop value ${j*i} , and I*J: ${i}*${j}`);
    
 
//   }  
// }

let arrayloop = [1,2.0,3,4,5,6,7,8,9,10]
let objloop={1:"1n",2:"2n",3:"3n",4:"4n",5:"5n",6:"6n",7:"7n",8:"8n",9:"9n",10:"10n"}

// Object.keys(objloop).forEach(keys => {
//   console.log(`Keys: ${keys}`);
//   console.log(`vlaue: ${objloop[keys]} type: ${typeof objloop[keys]}`);
// });

// let str = `my name mohd ammar qureshi`
// for (const value of arrayloop) { // best for array,string,iterable things
//   console.log(`value: ${value}`);
// }

// for (const key in objloop) { //  its best for object but also use in array,string
//   if (!Object.hasOwn(objloop, key)) continue; // break fot stoping after this conditon is true
  
//   const element = console.log(`Key: ${key} value: ${objloop[key]}`);

  
// }

const books = [
  { title: 'The Silent Forest', genre: 'Fiction', publish: 1985, edition: 2001 },
  { title: 'Digital Dreams', genre: 'Sci-Fi', publish: 1992, edition: 2010 },
  { title: 'History of Empires', genre: 'History', publish: 1978, edition: 2005 },
  { title: 'Mind and Matter', genre: 'Philosophy', publish: 1988, edition: 2012 },
  { title: 'The Last Kingdom', genre: 'Fiction', publish: 1995, edition: 2015 },
  { title: 'Science Simplified', genre: 'Education', publish: 2001, edition: 2020 },
  { title: 'Mystery of the Night', genre: 'Mystery', publish: 1990, edition: 2008 },
  { title: 'Journey to Mars', genre: 'Sci-Fi', publish: 2003, edition: 2021 },
  { title: 'Cooking Made Easy', genre: 'Cooking', publish: 2010, edition: 2022 },
  { title: 'The Art of War (Modern)', genre: 'Strategy', publish: 1982, edition: 2000 },

  { title: 'Hidden Truths', genre: 'Thriller', publish: 1999, edition: 2018 },
  { title: 'World Atlas', genre: 'Geography', publish: 2005, edition: 2019 },
  { title: 'Life of Legends', genre: 'Biography', publish: 1987, edition: 2011 },
  { title: 'Deep Ocean Secrets', genre: 'Science', publish: 1996, edition: 2016 },
  { title: 'Startup Guide', genre: 'Business', publish: 2012, edition: 2023 },
  { title: 'The Power Within', genre: 'Self-Help', publish: 2008, edition: 2021 },
  { title: 'Ancient Civilizations', genre: 'History', publish: 1975, edition: 2002 },
  { title: 'Code Mastery', genre: 'Technology', publish: 2015, edition: 2024 },
  { title: 'Fantasy Realms', genre: 'Fantasy', publish: 1993, edition: 2014 },
  { title: 'Psychology Basics', genre: 'Education', publish: 2000, edition: 2017 }
];
 
const userbooks = books.filter((bk)=>bk.genre === 'Technology')
console.log(userbooks);
console.log(`Result: ${userbooks.length}`);



// let fruit = "apple"
// switch (fruit) {
//   case "apple":
//   case "mango":
//   case "banana":
//   case "orenge":
//     console.log("Fruit are sweet");
//     break;

//   default:
//     console.log("this not sweet")
//     break;
// }