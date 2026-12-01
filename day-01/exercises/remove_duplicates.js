let numbers = [1, 2, 3, 2, 4, 1, 5];
let newArray = [];

for (let i = 0; i < numbers.length; i++) {
    if (!newArray.includes(numbers[i])) {
        newArray.push(numbers[i]);
    }
}

console.log("Original Array:", numbers);
console.log("Array after removing duplicates:", newArray);