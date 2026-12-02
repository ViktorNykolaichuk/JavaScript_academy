window.onload = function () {
    // Комбіноване завдання 'keydown' і 'keyup' для створення інтерактивного меню: Коли користувач натискає певну клавішу М, з'являється  меню ul елемент в якому 3 li, і зробити можливість  переміщатися по пунктах меню, використовуючи клавіші вгору/вниз змінюючи бекграунд. При натиску клавіші С меню зникає.

    document.body.style.position = "relative";
    document.body.style.boxSizing = "border-box";
    document.body.style.backgroundColor = "lightgray";

    let options = ["Вирівняти по центру", "Вирівняти по правому краю", "Вирівняти по лівому краю"];

    let menuEl = null;
    let elements = [];
    let chosenElementIndex = 0;


    document.addEventListener("keyup", (e) => {
        if (e.code === "KeyM") {

            if (document.querySelector(".context-menu")) {
                document.querySelector(".context-menu").remove();
            }
            e.preventDefault();
            createContextMenu(e, options);
        }
    });

    // Це щоб меню закривалось при кліку в будь-якому місці сторінки
    document.addEventListener("keyup", (e) => {
        if (e.code === "KeyC") {
            const existingMenu = document.querySelector(".context-menu");
            if (existingMenu) {
                existingMenu.remove();
            }
        }
    });

    function createContextMenu(e, options) {
        menuEl = document.createElement("ul");
        menuEl.classList.add("context-menu");
        menuEl.style.position = "absolute";
        menuEl.style.top = e.pageY + "px";
        menuEl.style.left = e.pageX + "px";
        menuEl.style.backgroundColor = "white";
        menuEl.style.padding = "10px";
        menuEl.style.listStyle = "none";
        document.body.append(menuEl);

        options.forEach(option => {
            const liEl = document.createElement("li");
            liEl.textContent = option;
            menuEl.append(liEl);
        })

        elements = [...menuEl.querySelectorAll("li")];
        chosenElementIndex = 0;
        elements[chosenElementIndex].style.backgroundColor = "lightblue";

        function closeMenu() {
            menuEl.remove();
            menuEl = null;
        }

        function moveSelection(step) {
            elements[chosenElementIndex].style.backgroundColor = "";
            chosenElementIndex = (chosenElementIndex + step + elements.length) % elements.length;
            elements[chosenElementIndex].style.backgroundColor = "lightblue";
        }

           document.addEventListener("keyup", (e) => {
        if (e.code === "KeyM" && !menuEl) {
            createMenu();
        }
        if (e.code === "KeyC" && menuEl) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (!menuEl) return; 

        if (e.key === "ArrowUp") {
            e.preventDefault();
            moveSelection(-1);
        }
        if (e.key === "ArrowDown") {
            e.preventDefault();
            moveSelection(1);
        }
    });
    }

    // Додаткове завдання 'onMouseDown' і 'onMouseUp': 
    // Реалізуйте просту гру "Перетягування": створіть об'єкт, який можна перетягувати в межах певної області, використовуючи події натискання та відпускання кнопки миші.

    const gameZone = document.createElement("div");
    gameZone.style.position = "relative";
    gameZone.style.boxSizing = "border-box";
    gameZone.style.width = "50vw";
    gameZone.style.height = "50vh";
    gameZone.style.border = "2vmin solid gray";
    gameZone.style.margin = "0";
    gameZone.style.padding = "0";
    document.body.append(gameZone);

    const playerEl = document.createElement("div");
    playerEl.style.width = "50px";
    playerEl.style.height = "50px";
    playerEl.style.backgroundColor = "green";
    playerEl.style.borderRadius = "50%";
    playerEl.style.position = "absolute";
    playerEl.style.top = "0px";
    playerEl.style.left = "0px";
    gameZone.append(playerEl);

    playerEl.addEventListener("mousedown", function (e) {

        const playerObj = playerEl.getBoundingClientRect();
        const shiftX = e.clientX - playerObj.left;
        const shiftY = e.clientY - playerObj.top;

        const maxX = gameZone.clientWidth - playerEl.clientWidth;
        const maxY = gameZone.clientHeight - playerEl.clientHeight;


        function onMouseMove(moveEvent) {

            const zone = gameZone.getBoundingClientRect();

            let posX = moveEvent.clientX - zone.left - gameZone.clientLeft - shiftX;
            let posY = moveEvent.clientY - zone.top - gameZone.clientTop - shiftY;

            posX = Math.max(0, Math.min(posX, maxX));
            posY = Math.max(0, Math.min(posY, maxY));

            playerEl.style.left = `${posX}px`;
            playerEl.style.top = `${posY}px`;
        }

        function onMouseUp() {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
        }

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    });
}