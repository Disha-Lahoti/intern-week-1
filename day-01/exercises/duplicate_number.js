let numbers = [1, 2, 3, 2, 4, 5, 1];

console.log("Duplicate numbers are:");

for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
        if (numbers[i] === numbers[j]) {
            console.log(numbers[i]);
            break;
        }
    }
}