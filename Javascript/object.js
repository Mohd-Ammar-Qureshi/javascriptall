//Object is kind of like map or dictionary
var details = ["ammar", 21,73.33, "developer", false];
let x = {
    name: "ammar",
    age: 20,
    persantage: 73.33,
    profession: "developer",
    isMarried: false
};
console.log(x.age);
x["age"] = 21; //updated value after june 2025
console.log(x["age"]);
x.age = 22; //update value after june 2026;
// final object
console.log("Final Object after updates:");
console.log(x);

console.log("Iterating over object properties:");

// for in loop to iterate over object properties
for (let key in x) {
    console.log(key + ": " + x[key]);
}   
// this will give all keys and values separately
console.log("All keys in the object:");
console.log(Object.keys(x));
console.log("All values in the object:");
console.log(Object.values(x));