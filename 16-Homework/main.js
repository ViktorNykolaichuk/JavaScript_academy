window.onload = function () {
    // Завдання 'onMouseOver' і 'onMouseOut': 
    // Створіть область на сторінці (наприклад, div), яка змінює свій фоновий колір, коли користувач наводить на неї курсор миші, та повертає початковий колір, коли курсор покидає цю область.
    const divEl1 = document.createElement("div");
    divEl1.style.width = "200px";
    divEl1.style.height = "200px";
    divEl1.style.backgroundColor = "blue";
    document.body.append(divEl1);

    divEl1.addEventListener("mouseover", function (e) {
        this.style.backgroundColor = "yellow";
    });

    divEl1.addEventListener("mouseout", function (e) {
        this.style.backgroundColor = "blue";
    });

    // Завдання 'onContextMenu': 
    // Створіть елемент текстовий блок, на який при правому кліку миші замість звичайного контекстного меню браузера з'являється власне створене контекстне меню. Це меню може містити опції, як-от "вирівняти по центру", "вирівняти по правому центру", "вирівняти по лівому краю", "Приховати елемент".
    const textEl = document.createElement("p");
    textEl.textContent = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, deserunt.";
    document.body.append(textEl);


    document.addEventListener("contextmenu", (e) => {

        let options = ["Вирівняти по центру", "Вирівняти по правому краю", "Вирівняти по лівому краю", "Приховати елемент"];

        // Це щоб меню закривалось по правому кліку в іншому місці сторінки
        const existingMenu = document.querySelector(".context-menu");
        if (existingMenu) {
            existingMenu.remove();
        }

        
        if (textEl.contains(e.target)) {
            e.preventDefault();
            createContextMenu(e, options);
        }
    });

    // Це щоб меню закривалось при кліку в будь-якому місці сторінки
    document.addEventListener("click", () => {
        const existingMenu = document.querySelector(".context-menu");
        if (existingMenu) {
            existingMenu.remove();
        }
    });

    function createContextMenu(e, options) {
        const menuEl = document.createElement("ul");
        menuEl.classList.add("context-menu");
        menuEl.style.display = "block";
        menuEl.style.position = "absolute";
        menuEl.style.top = e.pageY + "px";
        menuEl.style.left = e.pageX + "px";
        menuEl.style.backgroundColor = "lightgray";
        menuEl.style.padding = "10px";
        menuEl.style.listStyle = "none";
        document.body.append(menuEl);

        options.forEach(option => {
            const liEl = document.createElement("li");
            liEl.textContent = option;
            liEl.style.cursor = "pointer";
            
            liEl.addEventListener("mouseover", function (e) {
                e.target.style.backgroundColor = "white";
            });
            liEl.addEventListener("mouseout", function (e) {
                e.target.style.backgroundColor = "lightgray";
            });

            menuEl.append(liEl);
        })

    }
    // Завдання 'onMouseOver' і 'onMouseOut': 
    // Розмістіть зображення на сторінці,та додайте події де при наведенні курсору на зображення воно збільшується або підсвічується. Коли курсор миші покидає зображення, воно повертається до свого початкового розміру або стилю.

    const imgEl = document.createElement("img");
    imgEl.src = "img/logo.png";
    imgEl.style.width = "150px";
    imgEl.style.height = "auto";
    document.body.append(imgEl);

    imgEl.addEventListener("mouseover", function (e) {
        this.style.transform = "scale(1.5)";
        this.style.transition = "transform 0.3s ease";
        this.style.transformOrigin = "top left";
    });

    imgEl.addEventListener("mouseout", function (e) {
        this.style.transform = "scale(1)";
    });

    // Завдання 'keyup': 
    // Створіть ігрове поле, де користувач може переміщати об'єкт (наприклад, квадрат або коло) за допомогою клавіш стрілок. Рух об'єкта повинен зупинятися, коли клавіша відпущена

    const gameZone = document.createElement("div");
    gameZone.style.position = "relative";
    gameZone.style.boxSizing = "border-box";
    gameZone.style.width = "50vw";
    gameZone.style.height = "50vh";
    gameZone.style.border = "2vmin solid lightgray";
    gameZone.style.margin = "0";
    gameZone.style.padding = "0";
    document.body.append(gameZone);

    const playerEl = document.createElement("div");
    playerEl.style.width = "50px";
    playerEl.style.height = "50px";
    playerEl.style.backgroundColor = "black";
    playerEl.style.position = "absolute";
    playerEl.style.top = "0px";
    playerEl.style.left = "0px";
    gameZone.append(playerEl);

    let posX = 0;
    let posY = 0;

    document.addEventListener("keyup", function (e) {
        const step = 30;
        let maxY = gameZone.clientHeight - playerEl.clientHeight;
        let maxX = gameZone.clientWidth - playerEl.clientWidth;
        switch (e.key) {
            case "ArrowUp":
                posY = Math.max(0, posY - step);
                break;
            case "ArrowDown":
                posY = Math.min(maxY, posY + step);
                break;

            case "ArrowLeft":
                posX = Math.max(0, posX - step);
                break;
            case "ArrowRight":
                posX = Math.min(maxX, posX + step);
                break;
        }

        playerEl.style.top = `${posY}px`;
        playerEl.style.left = `${posX}px`;
    });

}