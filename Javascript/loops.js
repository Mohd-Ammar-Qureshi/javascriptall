for (let i = 1; i <=10; i++) {
    console.log("Iteration number: " + i);
}
let i = 1;
while (i <= 10) {
    console.log("While loop iteration: " + i);
    i++;
}
//LET DO WHILE LOOP
let j = 11;     
do {
    console.log("Do-While loop iteration: " + j);
    j++;
} while (j <= 20);
//print pattern like triangle
let rows = 5;
for (let a = 1; a <= rows; a++) {
    let pattern = ' -';
    for (let b = 1; b <= a; b++) {
        pattern += ' '+'* ';
    }
    console.log(pattern);
}       