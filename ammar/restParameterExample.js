function sumAll(...numbers) {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}
const result = sumAll(1, 2, 3, 4, 5);
console.log("Sum of numbers:", result);
