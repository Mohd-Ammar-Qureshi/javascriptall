age = 18;
if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}   
let score = 85;
let grade = (score >= 90) ? 'A' :
            (score >= 80) ? 'B' :
            (score >= 70) ? 'C' :
            (score >= 60) ? 'D' : 'F';
console.log("Your grade is: " + grade); 

rating = 5;
if (rating === 5) {
    console.log("Excellent!");
} else if (rating === 4) {
    console.log("Very Good!");
} else if (rating === 3) {
    console.log("Good!");
} else if (rating === 2) {
    console.log("Fair!");
} else if (rating === 1) {
    console.log("Poor!");
} else {
    console.log("Invalid rating.");
}           
// rating 3 digit number WITH LOGIC OPRATORS
X =45;
if (X >= 100 && X <= 999) {
    console.log("X is a 3-digit number.");
} else {
    console.log("X is not a 3-digit number.");
}