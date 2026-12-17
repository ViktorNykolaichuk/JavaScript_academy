window.onload = function () {
    // Створіть веб-сторінку з текстовим полем і кнопкою. При натисканні на кнопку, збережіть введення користувача у sessionStorage. Додайте ще одну кнопку, яка при натисканні відображатиме збережені дані у веб-сторінці.

    const t1Text = document.querySelector(".t1-text");

    const saveButton = document.querySelector(".save-button");
    const saveAnswer = document.querySelector(".save-answer");

    const showButton = document.querySelector(".show-button");
    const showAnswer = document.querySelector(".show-answer");

    saveButton.addEventListener("click", () => {
        const text = t1Text.value.trim();
        if (text === "") {
            saveAnswer.textContent = "There is no data to save"
        } else {
            sessionStorage.setItem("Text", text);
            saveAnswer.textContent = "Text is saved";
        }

    });

    showButton.addEventListener("click", () => {
        const textValue = sessionStorage.getItem("Text");
        if (textValue === null) {
            showAnswer.textContent = "No data";
        } else {
            showAnswer.textContent = textValue;
        }
    });

    // Створіть просту форму з декількома налаштуваннями (наприклад, кольором фону сторінки), і збережіть вибір користувача у localStorage. При наступному відкритті сторінки, застосуйте ці налаштування.

    const storageKey = "pageSettings";

    const form = document.getElementById("settingsForm");
    const resetBtn = document.getElementById("resetBtn");
    const message = document.getElementById("message");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const settings = {
            bgColor: form.elements.bgColor.value,
            textColor: form.elements.textColor.value,
            fontSize: form.elements.fontSize.value
        };

        localStorage.setItem(storageKey, JSON.stringify(settings));
        applySettings(settings);
        message.textContent = "Settings saved";
    });

    resetBtn.addEventListener("click", () => {
        localStorage.removeItem(storageKey);
        form.reset();
        document.body.removeAttribute("style");
        message.textContent = "Settings reset";
    });

    function applySettings(settings) {
        document.body.style.backgroundColor = settings.bgColor;
        document.body.style.color = settings.textColor;
        document.body.style.fontSize = settings.fontSize;
    }

    function loadSettings() {
        const saved = localStorage.getItem(storageKey);

        if (saved === null) {
            return;
        }

        const settings = JSON.parse(saved);

        form.elements.bgColor.value = settings.bgColor;
        form.elements.textColor.value = settings.textColor;
        form.elements.fontSize.value = settings.fontSize;

        applySettings(settings);
    }

    loadSettings();
    // Реалізуйте простий список завдань (to-do list), де можна додавати і видаляти пункти. Зберігайте список у localStorage, щоб після перезавантаження сторінки завдання залишалися доступні.

    const taskInput = document.querySelector("#taskInput");
    const addButton = document.querySelector("#addButton");
    const taskList = document.querySelector("#taskList");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function showTasks() {
        taskList.innerHTML = "";

        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.textContent = task + " ";

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                tasks.splice(index, 1);
                saveTasks();
                showTasks();
            });

            li.append(deleteButton);
            taskList.append(li);
        });
    }

    addButton.addEventListener("click", () => {
        const text = taskInput.value.trim();

        if (text === "") {
            return;
        }

        tasks.push(text);
        saveTasks();
        showTasks();
        taskInput.value = "";
    });

    showTasks();

    // Створіть об"єкт JavaScript, який включає різні типи даних (наприклад, рядки, числа, масиви, об"єкти). Використовуйте JSON.stringify для конвертації об"єкта у формат JSON. Потім збережіть цей JSON у файл. Ви можете зробити це в редакторі коду, зберігши дані у файл із розширенням .json.

    const student = {
        name: "Viktor",
        age: 29,
        isStudent: true,
        skills: ["HTML", "CSS", "JavaScript"],
        address: {
            city: "Zhytomyr",
            country: "Ukraine"
        },
        job: null
    };

    const json = JSON.stringify(student, null, 2);

    console.log(json);
}