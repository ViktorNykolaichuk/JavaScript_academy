window.onload = function () {
    // Завдання 1: Конвертер валют
    // Мета: Створити простий конвертер валют, який перетворює введені користувачем гроші з однієї валюти в іншу.
    // Інструкції:
    // Створіть два поля введення: одне для суми, друге для курсу обміну.
    // Додайте кнопку, яка виконає конвертацію при її натисканні.
    // При натисканні кнопки, зчитайте значення з обох полів і виконайте конвертацію.
    // Виведіть результат конвертації на сторінку.
    const amountInput = document.querySelector(".form-amount");
    const exchangeRateInput = document.querySelector(".form-exchange-rate");
    const resultSpan = document.querySelector(".result");
    const convertButton = document.querySelector(".convert-button");

    function convertCurrency(e) {
        e.preventDefault();

        const amount = Number(amountInput.value.replace(",", "."));
        const exchangeRate = Number(exchangeRateInput.value.replace(",", "."));

        if (isNaN(amount) || isNaN(exchangeRate) || amount <= 0 || exchangeRate <= 0) {
            resultSpan.textContent = "Incorrect input";
            return;
        }

        // Рахуємо і виводимо результат (округляємо до 2 знаків після коми)
        resultSpan.textContent = (amount * exchangeRate).toFixed(2);
    }

    convertButton.addEventListener("click", convertCurrency);

    // Завдання 2: Динамічний список задач
    // Мета: Створити додаток для управління списком задач, де користувач може додавати та видаляти задачі.

    // Інструкції:
    // Створіть поле введення для введення назви задачі.
    // Додайте кнопку для додавання задачі до списку.
    // Кожна додана задача повинна з'являтися на сторінці у вигляді списку.
    // Додайте можливість видалення задачі зі списку.

    const taskInput = document.querySelector(".form-task-input");
    const addTaskButton = document.querySelector(".add-task-button");
    const taskList = document.querySelector(".list-group-numbered");



    function createTask() {
        const task = taskInput.value.trim();
        if (!task) return;
        const liItem = document.createElement("li");
        liItem.classList.add("list-group-item", "d-flex", "align-items-center", "gap-2");
        console.log(liItem);


        const taskText = document.createElement("span");
        taskText.classList.add("text-break");
        taskText.textContent = task;


        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.classList.add("btn", "btn-info", "btn-sm", "ms-auto", "flex-shrink-0");
        removeButton.type = "button";
        
        removeButton.addEventListener("click", () => {
            liItem.remove();
        });

        liItem.append(taskText, removeButton);
        taskList.appendChild(liItem);

        taskInput.value = "";
        taskInput.focus();
    }

    function addTask(e) {
        e.preventDefault();
        createTask();
    }

    addTaskButton.addEventListener("click", addTask);

}