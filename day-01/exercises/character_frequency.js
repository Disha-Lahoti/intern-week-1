let str = "programming";
let frequency = {};

for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (frequency[ch]) {
        frequency[ch] = frequency[ch] + 1;
    } else {
        frequency[ch] = 1;
    }
}

console.log("Character Frequency:");

for (let ch in frequency) {
    console.log(ch + " : " + frequency[ch]);
}