let numbers = [-2, 1, -3, 4, -1, 2, 1, -5, 4];

let currentSum = numbers[0];
let maxSum = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    currentSum = Math.max(numbers[i], currentSum + numbers[i]);

    if (currentSum > maxSum) {
        maxSum = currentSum;
    }
}

console.log("Maximum Subarray Sum:", maxSum);