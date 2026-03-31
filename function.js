function One_to_N(n) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
    console.log("Completed printing numbers from 1 to " + n);
}
function rqn(a, b) {
    return Math.abs(a*a*a)+ Math.abs(b*b*b);
}
console.log("Function One_to_N output:see up");
One_to_N(10);
console.log("Function rqn output:");
console.log("rqn(2, 3): " + rqn(2, 3));
console.log("rqn(-2, -3): " + rqn(-2, -3));

// mathamatical functions
console.log(Math.abs(-7)); // 7
console.log(Math.max(5, 1)); // 5
console.log(Math.min(-5, 1)); // -5
console.log(Math.sqrt(49)); // 7
console.log(Math.pow(2, 3)); // 8
console.log(Math.round(4.6)); // 5
console.log(Math.ceil(4.2)); // 5
console.log(Math.floor(4.8)); // 4
console.log(Math.random()); // random number between 0 and 1
console.log(Math.random()*10); // random number between 0 and 10
console.log(Math.floor(Math.random()*10)+1); // random number between 1 and 10 without decimals
console.log(Math.sin(Math.PI / 2)); // 1
console.log(Math.cos(0)); // 1
console.log(Math.tan(Math.PI / 4)); // 1    
console.log(Math.log10(100)); // 2
console.log(Math.log(2.81)); // 2.81 = e => naturally is loge
console.log(Math.cbrt(10)); // cube root of 10

// floor and ceil examples
console.log("Floor and Ceil examples:");
console.log("Math.floor(5.9): " + Math.floor(5.9));
console.log("Math.ceil(5.1): " + Math.ceil(5.1));
console.log("Math.floor(-5.1): " + Math.floor(-5.1));
console.log("Math.ceil(-5.9): " + Math.ceil(-5.9));

// random number with for loop
console.log("Random numbers between 1 and 100:");
for (let i = 0; i < 5; i++) {
    let randNum = Math.floor(Math.random() * 100) + 1;
    console.log(randNum);
}
// one ex with ceil and loop
console.log("Random numbers between 1 and 100 using ceil:");
for (let i = 0; i < 5; i++) {
    let randNum = Math.ceil(Math.random() * 100);
    console.log(randNum);
}
//write a code to generate random integer between between -10 and 10
/*console.log("Random integers between -10 and 10:");
for (let i = 1; i <= 10; i++) {
    
    setTimeout(function () {
        let randNum = Math.floor(Math.random() * 21) - 10;
        console.log(randNum);
    },i*2000);
}*/
// print 10 to 1 but with delay of 1 second between each number
console.log("Printing 10 to 1 with delay:");
for (let i = 10; i >= 1; i--) {
    
    setTimeout(function () {
        console.log(11-i);
    },i*700);
}