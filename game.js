let yuliaHP = 1500;
let currentLevel = 0;

const attacks = [
{
message: "💗 КХМ..У ДАНИ ШТО ТО ВЫТЕКЛО... ИЗ ГЛАЗ 💗"
},
{
message: "💗 ДАНИЛ СПУСКАЕТ НА ЮЛИЮ... СТРЕЛЫ С НЕБА 💗"
},
{
message: "💗 ДАНЯ ЧИТАЕТ РЭПЧИК... ЮЛИЯ ПОТЕКЛА 💗"
}
];

function startGame() {
document.getElementById("start-screen").classList.add("hidden");
document.getElementById("battle-screen").classList.remove("hidden");

document.getElementById("battle-message").textContent =
    "СЛАДКИЙ МИЛЫЙ МОЙ САМЫЙ ЛЮБИМЫЙ";
}

function attack(index) {
if (yuliaHP <= 0) return;

const button = document.getElementById("attack-" + index);

if (button.disabled) return;

yuliaHP -= 500;
currentLevel++;
const danyaSprite = document.querySelector("#danya-sprite img");

const danyaImages = [
    "images/danya-lasers.png",
    "images/danya-cupid.png",
    "images/danya-rap.png"
];

danyaSprite.src = danyaImages[index];

setTimeout(() => {
    danyaSprite.src = "images/danya.png";
}, 1200);
const sprite = document.querySelector("#yulia-sprite img");

if (sprite) {
    sprite.src = "images/yulia-boss-damage.png";
}

document.getElementById("yulia-hp").style.width =
    (yuliaHP / 1500 * 100) + "%";

document.getElementById("yulia-hp-text").textContent =
    yuliaHP + " / 1500 HP";

document.getElementById("battle-message").textContent =
    attacks[index].message;

button.disabled = true;
button.innerHTML = "💗 АТАКА ИСПОЛЬЗОВАНА 💗";

document.getElementById("level").textContent =
    "УРОВЕНЬ " + currentLevel + " / 3";

if (yuliaHP > 0) {
    setTimeout(() => {
        if (sprite) {
            sprite.src = "images/yulia-boss.png";
        }
    }, 700);
}

if (yuliaHP === 0) {
    document.getElementById("battle-message").textContent =
        "💗 ТЫ ЛИШИЛ ЮЛИЮ ДЕЙСТВИТЕЛЬНОСТИ...💗";

    setTimeout(showFinal, 1500);
}
}

function showFinal() {
document.getElementById("battle-screen").classList.add("hidden");
document.getElementById("final-screen").classList.remove("hidden");
}
function restartGame() {
// Сбрасываем здоровье и уровень
yuliaHP = 1500;
currentLevel = 0;

// Возвращаем здоровье Юлии
document.getElementById("yulia-hp").style.width = "100%";
document.getElementById("yulia-hp-text").textContent = "1500 / 1500 HP";

// Возвращаем обычную картинку Юлии
document.querySelector("#yulia-sprite img").src = "images/yulia-boss.png";

// Возвращаем уровень
document.getElementById("level").textContent = "УРОВЕНЬ 0 / 3";

// Сбрасываем кнопки атак
for (let i = 0; i < 3; i++) {
    const button = document.getElementById("attack-" + i);
    button.disabled = false;
}

// Возвращаем начальные экраны
document.getElementById("final-screen").classList.add("hidden");
document.getElementById("start-screen").classList.remove("hidden");

// Возвращаем начальное сообщение
document.getElementById("battle-message").textContent = "ойойой";
}