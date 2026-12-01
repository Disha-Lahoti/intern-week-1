let numbers = [1, 2, 4, 5, 6];

let n = 6;
let total = (n * (n + 1)) / 2;
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}

let missing = total - sum;

console.log("Missing number is:", missing);