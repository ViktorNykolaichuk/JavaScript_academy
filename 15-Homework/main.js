window.onload = function () {
    // 1. onclick
    // Задача: Створіть кнопку та елемент Р з текстом, при кліку на кнопку текст змінює колір. Можете використати функцію яка генерує різний колір.
    function makeRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    const bodyEl = document.querySelector("body");
    const buttonEl = document.createElement("button");
    buttonEl.textContent = "Change color of the text below";
    bodyEl.append(buttonEl);

    const pTextElem = document.createElement("p");
    pTextElem.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum molestias sunt, dolores consequuntur repudiandae quod, quidem aliquid odio, dicta sed sequi delectus. Molestiae eius, mollitia culpa maxime cum reprehenderit at.";
    bodyEl.append(pTextElem);


    buttonEl.addEventListener("click", () => pTextElem.style.color = makeRandomColor());

    // 2. ondblclick
    // Задача: Створіть елемент який при подвійному кліку збільшує свій розмір в 2 рази ( змінюємо width i height).
    bodyEl.append(document.createElement("hr"));

    const divEl = document.createElement("div");
    divEl.style.width = "200px";
    divEl.style.height = "200px";
    divEl.style.backgroundColor = "black";
    bodyEl.append(divEl);
    divEl.addEventListener("dblclick", () => {
        divEl.style.width = (divEl.offsetWidth * 2) + "px";
        divEl.style.height = (divEl.offsetHeight * 2) + "px";
    });

    // 3. addEventListener і removeEventListener
    // Створити кнопку і текстовий елемент в якому розмістіть лічільник: 0, при кліку на кнопку в текстовому значенні повино збільшуватись значення на 1. Коли значення лічильника перевищує 10, кнопка перестає реагувати на кліки.
    bodyEl.append(document.createElement("hr"));
    
    const buttonEl2 = document.createElement("button");
    buttonEl2.textContent = "onclick counter";
    bodyEl.append(buttonEl2);

    const pTextElem2 = document.createElement("p");
    pTextElem2.textContent = "0";
    bodyEl.append(pTextElem2);


    function clickCounterFunc(eventType, maxNumber, buttonEl, textEl, func) {
        let counter = parseInt(textEl.textContent);
        if (counter < maxNumber) {
            counter++;
            textEl.textContent = counter;
        }
        if (counter >= maxNumber) {
            buttonEl.removeEventListener(eventType, func);
        }
    }
    let maxNumber = 10;
    let counterClick = () => clickCounterFunc("click", maxNumber, buttonEl2, pTextElem2, counterClick);

    buttonEl2.addEventListener("click", counterClick);

    // 4. Створіть веб-сторінку з кнопкою та 10 елементами (наприклад, div). Підключіть обробник події onclick до кожного елементу. Коли користувач натисне на елемент,цей елемент має бути видалений зі сторінки.
    bodyEl.append(document.createElement("hr"));

    const buttonEl3 = document.createElement("button");
    buttonEl3.textContent = "Delete button";
    bodyEl.append(buttonEl3);

    let removeButton = () => removeElement(buttonEl3);
    buttonEl3.addEventListener("click", removeButton)

    for (let i = 0; i < 10; i++) {
        const divEl3 = document.createElement("div");
        divEl3.textContent = "Delete element";
        bodyEl.append(divEl3);
        let removeDiv = () => removeElement(divEl3);
        divEl3.addEventListener("click", removeDiv)
    }
    function removeElement(element) {
        element.remove();
    }
    // 5.event.target   
    // Створіть блок з классом blockContainer з 3 кнопками,  в кожної з яких унікальний клас button.first, button.second, button.third.
    bodyEl.append(document.createElement("hr"));

    let blockContainer = document.createElement("div");
    blockContainer.classList.add("blockContainer");

    let button1 = document.createElement("button");
    button1.textContent = "Button 1";
    button1.classList.add("button", "first");

    let button2 = document.createElement("button");
    button2.textContent = "Button 2";
    button2.classList.add("button", "second");

    let button3 = document.createElement("button");
    button3.textContent = "Button 3";
    button3.classList.add("button", "third");

    blockContainer.append(button1, button2, button3);
    bodyEl.append(blockContainer);

    // Додайте обробник кліка на blockContainer і при кліку на кнопку виводьте alert в якому повідомляйте яка кнопка отримала клік.
    blockContainer.addEventListener("click", function (event) {
        if (event.target.classList.contains("button")) {
            alert(`Clicked on ${event.target.classList[1]}`);
        }
    });

}