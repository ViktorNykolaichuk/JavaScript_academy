window.onload = function () {
    // Напишіть функцію, яка приймає повідомлення та час у мілісекундах як аргументи, і виводить це повідомлення у консоль після зазначеного часу.
    function logMessage(message, time) {
        function logMes() {
            console.log(message);
        }
        setTimeout(logMes, time);
    }

    logMessage("Hello", 1000);

    // Створіть кнопку яка при натисканні запускає таймер, який виводить збільшення лічильника кожну секунду. Коли лічильник досягне 10, автоматично зупиніть таймер.
    const timerBtn = document.querySelector(".timer-button");
    const timerText = document.querySelector(".timer-text");

    let counter = 0;
    let counterId = null;
    function count() {
        counter++;
        timerText.textContent = counter;
        if (counter === 10) {
            clearInterval(counterId);
        }
    }
    function startCount() {
        timerBtn.removeEventListener("click", startCount);
        counterId = setInterval(count, 1000);
    }
    timerBtn.addEventListener("click", startCount);

    // Створіть HTML сторінку з кнопкою, яка змінює колір фону сторінки на випадковий колір який заданий в css зміних при кожному натисканні.

    let changeBtn = document.querySelector('.change-background');
    const colors = ["--color-1", "--color-2", "--color-3", "--color-4"];
    changeBtn.onclick = function () {
        let root = document.documentElement;
        const index = Math.floor(Math.random() * colors.length);
        root.style.setProperty("--backgroundColor", `var(${colors[index]})`);
    }

    // Додадткова робота:
    // Реалізуйте таймер з дизайну
    // https://www.figma.com/file/AQtBhmWEI5QPOiH29eJAev/Pomodoro-File-Playground-File-(Copy)?node-id=0%3A1&mode=dev

    const timerDisplay = document.querySelector(".timer-display");
    const timerStartBtn = document.querySelector(".btn-start");
    const timerResetBtn = document.querySelector(".btn-reset");

    let time = 25 * 60;
    let timerId = null;
    function timeFormat() {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        let minutesFormat = minutes < 10 ? `0${minutes}` : minutes;
        let secondsFormat = seconds < 10 ? `0${seconds}` : seconds;
        timerDisplay.textContent = `${minutesFormat}:${secondsFormat}`
    }

    timerStartBtn.onclick = function () {
        if (timerId !== null || time === 0) return;
        timerId = setInterval(function () {
            time--;
            timeFormat();

            if (time === 0) {
                clearInterval(timerId);
                timerId = null;
            }
        }, 1000);
    }

    timerResetBtn.onclick = function () {
        clearInterval(timerId);
        timerId = null;
        time = 25 * 60;
        timeFormat();
    }
}