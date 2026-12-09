window.onload = function() {
// 1. Знаходження всіх великих літер в тексті і збереження їх в масив
let textStr = "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos itaque vero laborum fugit harum! Quia, cumque necessitatibus nemo veniam odit dolor impedit aspernatur, ipsa vitae minima quasi doloribus repellendus cupiditate!";

let reg1 = /[A-Z]/g;
let res1 = textStr.match(reg1);
console.log(res1);

// 2. Вибір числових значень зі строки
let operation = "5 плюс 7 = 3";

let numbersReg = /\d/g;
let res2 = operation.match(numbersReg);
console.log(res2);


// 3. Знаходження слів із певною кількістю символів:
// Напишіть регулярний вираз для знаходження слів у тексті, що складаються рівно з 5 букв, можна взяти текст з textStr з першого завдання
let reg3 = /\b[a-z]{5}\b/gi;
let res3 = textStr.match(reg3);
console.log(res3);

}