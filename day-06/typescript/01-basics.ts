// 1. Primitive types: string, number, boolean
const traineeName: string = "Alex";
const traineeAge: number = 21;
const isLearningTypeScript: boolean = true;

console.log("Name:", traineeName);
console.log("Age:", traineeAge);
console.log("Learning TypeScript:", isLearningTypeScript);

// 2. Arrays
const scores: number[] = [85, 90, 78];
scores.push(92);
console.log("Scores:", scores);

// 3. Object type
const trainee: { name: string; age: number; active: boolean } = {
  name: traineeName,
  age: traineeAge,
  active: isLearningTypeScript
};
console.log("Trainee:", trainee);
