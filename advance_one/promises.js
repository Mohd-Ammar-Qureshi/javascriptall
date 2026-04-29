// //Do an asyn task
// // DB calls, cryptyography, network

// const promiseOne = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log('Async task is complete')
//         resolve();
//     },1000)
// })
// promiseOne.then(function(){
//     console.log("Promise consumed")
// })


// new Promise(function(resolve,reject) {
//     setTimeout(() => {
//         console.log("Async task 2");
//         resolve();
//     }, 1000);
// })
// .then(function() {
//     console.log('Async 2 resolved');
    
// })

// const promiseThree = new Promise(function (resolve,reject) {
//     setTimeout(() => {
//         resolve({username:"Qure", email: "Qure@example"})
//     },1000);
// })

// promiseThree.then(function(user){
//     console.log(user);
    
// })

// const promiseFour = new Promise(function(resolve,reject) {
//     setTimeout(() => {
//         let error = false
//         if (!error) {
//             resolve({username:"ammar", password: "12389"})
//         }else{
//             reject('ERROR: something went wrong')
//         }
//     }, 1000);
// })
// promiseFour.then((user)=>
// {    return user.username
// })
// .then((username)=>{
//     console.log(username);
    
// })
// .catch(function(error){
//     console.log(error);
    
// })

// const promiseFive = new Promise(function(resolve,reject) {
//     setTimeout(function() {
//         let error = true 
//         if(!error){
//             resolve({username:"javascript", password:"12345"})
//         }
//         else{
//             reject("ERROR: js went wrong")
//         }
//     },1000)
// });
// async function consumePromiseFive() {
//     try{
//         const response = await promiseFive
//         console.log(response)
//     }
//     catch(error){
//         console.log(error)
//     }
// }
// consumePromiseFive();

// async function getAllUsers() {
//     try{
//         const response = await fetch('https://randomuser.me/api/')
//         const data = await response.json()  //we need to use await conversion take time
//         console.log(data);
//     }
//     catch(error){
//         console.log("E: ",error);
        
//     }
// }
// // getAllUsers();

// fetch('https://randomuser.me/api/')
// .then((response) =>{
//     return response.json()
// })
// .then((data) =>{
//     console.log(typeof data);
    
    
// })
// .catch((error)=> console.log(error))

// ///
// const User = {
//     name: "ammarq",
//     email: "ammar@example.com"
// }

// const Teacher = {
//     makeVideo: true
// }

// const TeachingSupport = {
//     isAvailble: false
// }

// const TASupport = {
//     makeAssignment: "JS assignment",
//     fullTime: true,
//     __proto__: TeachingSupport
// }

// Teacher.__proto__ = User

// Object.setPrototypeOf(TeachingSupport, Teacher) //modern syntex

// console.log(TeachingSupport.isAvailble); // false
// console.log(TASupport.name); // ammarq

// let usernamex = "ChaiAurCode   "

// String.prototype.trueLenght=function(){
//     console.log(`${this}`); // jo nhi pass kare ge wo return kare ga 
//     console.log(`True length is: ${this.trim().length}`);
    
// }
// usernamex.trueLenght()

// prototype is a built-in mechansism in javascript 
// that allows objects to inherit prperties and methods from anther object
// every javascript object has a hidden property called [prototype]
//(you can access it using __proto__), which lniks to another object

// function setUserName(username){
//     //complex DB calls
//     this.username = username
//     console.log("called");
    
// }
// function createUser(username,email,password){
//     setUserName.call(this,username) // call() is a method used to manually set the value of this when calling a function

//     this.email = email
//     this.password=password
// }

// const chai = new createUser("chai","chai@gmail.co","2434") //new keyword is used to create a new object from a constructor function
// console.log(chai);
// /*
//  1 creates a new empty object {}
//  2 sets prototype (__proto__)
//  3 Bind this to new object 
//  4 return the object
// */ 

/////////////   class    //////////////
// class user{
//     constructor(username,email,password){
//         this.username=username
//         this.email=email
//         this.password=password
//     }

//     encryptPassword(){

//         const math = Math.floor(Math.random()*(1000))+1
//         return `joyboyaone${this.password}${math}picemmmar`
//     }
// }
// const chai = new user("userChai","userchai@name.chai","use7380chai@")
// console.log(chai.encryptPassword());

// class User{
//     constructor(userName){
//         this.userName = userName
//     }
//     logMe(){
//         console.log(`USERNAME is ${this.userName}`);
//     }
// }

// class Teacher extends User{
//     constructor(userName,email,password){
//         super(userName) //super is used to call the parent class constructor or methods.
//                             //👉 Without super(), this won’t work in child class constructor.
//         this.email=email
//         this.password=password
//     }   
    //extends is used to create a child class from a parent class.
    //It means: “Take all properties and methods from the parent and reuse them.”
//     addCourse(){
//         console.log(`A new course was added by ${this.userName}`)
//     }
// }
// const chai = new Teacher("chai","chai@teacher.com","4355")
// chai.addCourse()
// chai.logMe()
// console.log(chai instanceof Teacher); //true
// console.log(chai instanceof User); // true
// console.log(Teacher instanceof User); // false
// console.log(User instanceof Teacher); // false  
//  //“Is this object created from this class (or inherited from it)?”


