/* 
## parts of OOP
Object literal

- Constructor function
- Prototyoes
- Classes
- Instances (new, this)

## 4 pillars (OOP)
Abstraction
Encapaulation
Inheritance 
Polymorphism
*/



function createUser(username, price){
    this.username = username
    this.price = price
}

createUser.prototype.increment = function (){
    this.price++
}
createUser.prototype.printf = function(){
    console.log(`Price is ${this.price}`); // this meaning Whoever accesses
}
const chai = new createUser("chai", 25) // use of new key (read addtional property)
const tea = new createUser("tea", 250) 

chai.printf()
tea.printf()


//Prototype
let myHeros = ["Thor","Spiderman"];  //array

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`); // this meaning which spiderman, in this 
    }
}
Object.prototype.ammar = function(){ //we creat method <==== 
    console.log(`ammar is present in all objects`);

}
heroPower.ammar()
myHeros.ammar() // we access in any anner prototype [Object is top Top high are key]