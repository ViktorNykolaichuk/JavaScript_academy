window.onload = function () {
    // Форма з вибором улюбленого кольору:
    // Створіть форму з декількома радіокнопками, кожна з яких представляє різний колір (наприклад, червоний, зелений, синій).
    // Використовуйте подію onchange для кожної радіокнопки, щоб змінювати колір фону сторінки відповідно до вибору користувача.

    const colorForm = document.querySelector(".favoriteColor");
    const colorResult = document.querySelector(".favoriteColorSpan");

    const [...colors] = document.querySelectorAll("input[name='color']");

    colorForm.addEventListener("change", () => {
        let selectColor = "";
        for (const color of colors) {
            if (color.checked) {
                selectColor = color.value;

                break;
            }
        }
        colorResult.innerText = selectColor ? `${selectColor}` : `Choose color`;
        document.body.style.backgroundColor = selectColor;
    });

    // Форма для вибору хобі з чекбоксами:
    // Створіть чекбокси для різних хобі (наприклад, читання, спорт, музика).
    // Встановіть обробник події onchange для кожного чекбоксу, щоб відображати список вибраних хобі у текстовому елементі під формою.
    const hobbieResult = document.querySelector(".resultHobbies");
    const hobbies = document.querySelectorAll("input[name='hobbie']");

    function showHobbies() {
        hobbieResult.innerHTML = "";
        hobbies.forEach((h) => {
            if (h.checked) {
                const p = document.createElement("p");
                p.innerText = h.value;
                hobbieResult.appendChild(p);
            }
        });
    }
    hobbies.forEach((h) => h.addEventListener("change", showHobbies));

    // Рішення лектора
    // const [...hobbyCheckboxes] = document.querySelectorAll('input[name="hobby"]');
    // const selectedHobbyEl = document.querySelector('#selectedHobby');
    // hobbyCheckboxes.forEach(checkbox => {
    //     checkbox.addEventListener('change', function () {
    //         const checkedHobbies = hobbyCheckboxes.filter(i => i.checked).map(i => i.value);
    //         selectedHobbyEl.textContent = `Вибранно такі хоббі ${checkedHobbies.join(', ')}`;
    //     });

    // });

    // Форма з вибором країни із випадаючого списку:
    // Створіть випадаючий список з назвами країн.
    // Використовуйте подію onchange для випадаючого списку, щоб виводити інформацію про вибрану країну, таку як столиця або населення, в іншому елементі на сторінці.
    const countryForm = document.querySelector(".countryes");
    const countryInform = document.querySelector(".countryInformation");

    countryForm.addEventListener("change", function () {
        countryInform.innerHTML = "";
        let description = document.createElement("p");
        description.innerText = countryInformation(this.value);
        countryInform.appendChild(description);
    });

    function countryInformation(country) {
        switch (country) {
            case "ukraine":
                return "Столиця: Київ. Населення: близько 28,5 – 33 млн осіб.";
            case "argentina":
                return "Столиця: Буенос-Айрес. Населення: близько 46 млн осіб.";
            case "tunis":
                return "Столиця: Туніс. Населення: близько 12,4 млн осіб.";
            case "morocco":
                return "Столиця: Рабат. Населення: близько 38,8 млн осіб.";

            default:
                return "";
        }
    }

    // Форма для оцінювання якості обслуговування:
    // Створіть групу радіокнопок для оцінки від 1 до 5.
    // Додайте обробник події onchange для виявлення вибору користувача, а потім виведіть відповідне повідомлення (наприклад, "Дякуємо за вашу оцінку!").
    const rateAppEl = document.querySelector(".rateApp");
    const rateAppSpan = document.querySelector(".rateAppSpan");
    rateAppEl.addEventListener("change", function (e) {
        rateAppSpan.innerText = answerToRate(e.target.value);
    });

    function answerToRate(rate) {

        switch (rate) {
            case "5":
            case "4":
                return "Дякуємо за високу оцінку!";
            case "3":
                return "Дякуємо за оцінку!";
            case "2":
            case "1":
                return "Напишіть, будь ласка, детальніше що саме Вам не сподобалось?";
            default:
                break;
        }
    }
    // Рішення лектора
    // const [...radioButtonsEl] = document.querySelectorAll('input[name="raiting"]');
    // const resultEl = document.querySelector('#ratingResult');
    // radioButtonsEl.forEach(radioEl => {
    //     radioEl.addEventListener('change', function () {
    //         resultEl.textContent = `Рейтинг товару за вашою оцінкою ${this.value}`;
    //     });
    // })

    // Додаткове завдання:
    // Створіть форму замовлення піци де в селекті є назва, за допомогою радіобатонів вибирається розмір, а за допогою чекбоксів додаткова начинка.
    // При зміні в формі треба рахувати ціну.
    // Кожний розмір +50 до ціни кожна додаткова вибрана начинка +25 до ціни.

    const pizzaName = document.querySelector(".pizzaName");
    const pizzaSize = document.querySelector(".pizzaSize");
    const pizzaTopping = document.querySelector(".pizzaTopping");
    const toppings = document.querySelectorAll("input[name='topping']");
    const sizes = document.querySelectorAll("input[name='size']");
    const yourOrder = document.querySelector(".order");
    const yourPrice = document.querySelector(".price");

    function updateOrder() {
        const selected = pizzaName.selectedOptions[0];
        const pizzaPrice = Number(selected.value);
        const pizzaTitle = selected.id;

        let sizePrice = 0;
        let sizeTitle = "";
        sizes.forEach((s) => {
            if (s.checked) {
                sizePrice = Number(s.value);
                sizeTitle = s.nextElementSibling.innerText;
            }
        });

        let toppingPrice = 0;
        const toppingNames = [];
        toppings.forEach((t) => {
            if (t.checked) {
                toppingPrice += Number(t.value);
                toppingNames.push(t.id);
            }
        });

        if (!pizzaTitle) {
            yourOrder.innerText = "";
            yourPrice.innerText = "";
            return;
        }

        let text = ` ${sizeTitle} ${pizzaTitle}`;
        if (toppingNames.length) {
            text += `, with extra: ${toppingNames.join(", ")}.`;
        }
        yourOrder.innerText = text;
        yourPrice.innerText = `${pizzaPrice + sizePrice + toppingPrice} UAH`;
    }
    pizzaName.addEventListener("change", updateOrder);
    pizzaSize.addEventListener("change", updateOrder);
    pizzaTopping.addEventListener("change", updateOrder);
}