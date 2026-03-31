let arr = [1, -2, -3, 4, 5];
console.log("Original array: " + arr);

let brr = [];
for(const ele of arr){
    brr.push(Math.abs(ele*2));
}
console.log("Array after applying Math.abs using for...of loop: " + brr);

let arr1 = [7, -4, 3, -8, 0];
console.log("Original array: " + arr1);
function twice(x) {
    return x * 2;
}
function square(x) {
    return x * x;
}
function add10(x) {
    return x + 10;
}
let crr = arr1.map(add10);
console.log("Array after applying add10 function using map: " + crr);

arr1 = arr1.map((ele1) => ele1 * ele1);
console.log("Array after multiplying each element by 3 using map and arrow function: " + arr1);

let arr2 = [10, 15, 20, 25, 30];
console.log("Original array: " + arr2);
let drr = arr2.filter((ele2) => ele2 > 18);
console.log("Array after filtering elements greater than 18 using filter and arrow function: " + drr);

let arr3 = [1, 2, 3, 4, 5];
console.log("Original array: " + arr3);
let sum = arr3.reduce((accumulator, currentValue) => accumulator + currentValue);
console.log("Sum of all elements using reduce and arrow function: " + sum);

// sorting example
let arr4 = [5, 2, -9, 1, 5, 6];
console.log("Original array: " + arr4);
arr4.sort((a, b) => a - b);
console.log("Array after sorting in ascending order: " + arr4);
arr4.sort((a, b) => b - a);
console.log("Array after sorting in descending order: " + arr4);

arr4 = arr4.sort((a,b) => Math.abs(a) - Math.abs(b));
console.log("Array after sorting based on absolute values: " + arr4);