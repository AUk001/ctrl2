// 1. Запрашиваем данные и сразу преобразуем в числа через Number()
let testScore = Number(prompt("Введите баллы за тест (0–50):"));
let hwScore = Number(prompt("Введите баллы за домашнее задание (0–30):"));
let attendanceScore = Number(prompt("Введите баллы за посещаемость (0–20):"));

// 2. Проверка на валидность (числа, отрицательные значения и лимиты)
if (isNaN(testScore) || isNaN(hwScore) || isNaN(attendanceScore)) {
    console.log("Ошибка: Введенные данные должны быть числами.");
} 
else if (testScore < 0 || testScore > 50 || 
         hwScore < 0 || hwScore > 30 || 
         attendanceScore < 0 || attendanceScore > 20) {
    console.log("Ошибка: Баллы не могут быть отрицательными или превышать лимит.");
} 
else {
    // 3. Рассчитываем общий балл
    let totalScore = testScore + hwScore + attendanceScore;
    let grade = "";

    // 4. Определяем оценку через if / else
    if (totalScore >= 90) {
        grade = "Отлично";
    } else if (totalScore >= 75) {
        grade = "Хорошо";
    } else if (totalScore >= 60) {
        grade = "Удовлетворительно";
    } else {
        grade = "Неудовлетворительно";
    }

    // 5. Выводим результат в консоль
    console.log("Общий балл: " + totalScore);
    console.log("Итоговая оценка: " + grade);
}