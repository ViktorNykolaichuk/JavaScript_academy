window.onload = function () {
    // 1. Створіть сторінку та підключіть до неї js
    // 2. За допомогою js  створіть на сторінці елемент header  та задайте padding 50px та background-color жовтого кольору і властивість text-align center
    const headerEl = document.createElement("header");
    headerEl.style.backgroundColor = "yellow";
    headerEl.style.padding = "50px";
    headerEl.style.textAlign = "center";
    document.body.append(headerEl);
    // 3. 
    const menuData = [
        { name: 'Головна', url: '/' },
        { name: 'Про нас', url: '/about' },
        { name: 'Послуги', url: '/services' },
        { name: 'Наші відділення', url: '/branches' },

    ];
    // Створіть в хедері А теги з значенням з обєкта name  встановленим значенням в href з url.
    for (let element of menuData) {
        let newA = document.createElement("a");
        newA.innerHTML = element.name;
        newA.setAttribute("href", element.url);
        headerEl.append(newA);
    }

    // 4. Додайте тегам А що створені в header  атрибут target з властивістю _blank
    let aEl = document.querySelectorAll("header > a");
    for (let el of aEl) {
        el.setAttribute("target", "_blank");
    }

    // 5. Створіть блок за допомогою js задайте блоку стиль display flex та в середині цього блоку створіть 50 div блоків з правилом border-radius, width 50px height 50px та background-color
    // Додаткове завдання: спробуйте зробити  завдання 5 так щоб в кожного div елемента був унікальний бекграунд
    let blockEl = document.createElement("div");
    blockEl.style.display = "flex";
    document.body.appendChild(blockEl);

    for (let i = 0; i < 50; i++) {
        let insideBlockEl = document.createElement("div");
        insideBlockEl.style.borderRadius = "50%";
        insideBlockEl.style.width = "50px";
        insideBlockEl.style.height = "50px";
        insideBlockEl.style.backgroundColor = makeRandomColor();
        blockEl.appendChild(insideBlockEl);
        // 6. Додайте всім стврореним 50 div елементам класс circle-elemt
        insideBlockEl.classList.add("circle-elemt");
    }

    function makeRandomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }
}