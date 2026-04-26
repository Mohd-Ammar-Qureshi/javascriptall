//Do an asyn task
// DB calls, cryptyography, network

const promiseOne = new Promise(function(resolve,reject){
    setTimeout(function(){
        console.log('Async task is complete')
        resolve();
    },1000)
})
promiseOne.then(function(){
    console.log("Promise consumed")
})


new Promise(function(resolve,reject) {
    setTimeout(() => {
        console.log("Async task 2");
        resolve();
    }, 1000);
})
.then(function() {
    console.log('Async 2 resolved');
    
})

const promiseThree = new Promise(function (resolve,reject) {
    setTimeout(() => {
        resolve({username:"Qure", email: "Qure@example"})
    },1000);
})

promiseThree.then(function(user){
    console.log(user);
    
})

const promiseFour = new Promise(function(resolve,reject) {
    setTimeout(() => {
        let error = false
        if (!error) {
            resolve({username:"ammar", password: "12389"})
        }else{
            reject('ERROR: something went wrong')
        }
    }, 1000);
})
promiseFour.then((user)=>
{    return user.username
})
.then((username)=>{
    console.log(username);
    
})
.catch(function(error){
    console.log(error);
    
})

const promiseFive = new Promise(function(resolve,reject) {
    setTimeout(function() {
        let error = true 
        if(!error){
            resolve({username:"javascript", password:"12345"})
        }
        else{
            reject("ERROR: js went wrong")
        }
    },1000)
});
async function consumePromiseFive() {
    try{
        const response = await promiseFive
        console.log(response)
    }
    catch(error){
        console.log(error)
    }
}
consumePromiseFive();

async function getAllUsers() {
    try{
        const response = await fetch('https://randomuser.me/api/')
        const data = await response.json()  //we need to use await conversion take time
        console.log(data);
    }
    catch(error){
        console.log("E: ",error);
        
    }
}
// getAllUsers();

fetch('https://randomuser.me/api/')
.then((response) =>{
    return response.json()
})
.then((data) =>{
    console.log(typeof data);
    
    
})
.catch((error)=> console.log(error))

///
const User = {
    name: "ammarq",
    email: "ammar@example.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailble: false
}

const TASupport = {
    makeAssignment: "JS assignment",
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

Object.setPrototypeOf(TeachingSupport, Teacher) //modern syntex

console.log(TeachingSupport.isAvailble); // false
console.log(TASupport.name); // ammarq