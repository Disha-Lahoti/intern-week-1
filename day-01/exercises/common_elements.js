let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];

let common = [];

for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
        if (arr1[i] === arr2[j] && !common.includes(arr1[i])) {
            common.push(arr1[i]);
        }
    }
}

console.log("Common elements:", common);