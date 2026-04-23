var numbers = [5, 12, 8, 130, 44, 2, 9];

let sum = 0;
let countMoreThan10 = 0;
let max = numbers[0]; 
let min = numbers[0];

console.log("Числа больше 10:");

for (let i = 0; i < numbers.length; i++) {
    let current = numbers[i];

    if (current > 10) {
        console.log(current);
        countMoreThan10++; 
    }

    sum += current;

    if (current > max) {
        max = current;
    }
    if (current < min) {
        min = current;
    }
}

console.log("---");
console.log("Сумма всех чисел: " + sum);
console.log("Максимальное число: " + max);
console.log("Минимальное число: " + min);
console.log("Количество чисел больше 10: " + countMoreThan10);