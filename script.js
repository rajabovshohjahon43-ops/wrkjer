/* =========================
   ENVELOPE INTERACTION
========================= */

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const closeButton = document.getElementById("closeButton");

const letterOverlay = document.getElementById("letterOverlay");
const openHint = document.getElementById("openHint");

let isOpened = false;

function openLetter() {

    if (isOpened) return;

    isOpened = true;

    envelope.classList.add("open");

    openHint.textContent = "Your special letter is waiting... ♡";

    openButton.textContent = "READ YOUR LETTER ♥";

    setTimeout(() => {
        letterOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    }, 1100);
}

function closeLetter() {

    letterOverlay.classList.remove("active");

    document.body.style.overflow = "";

    setTimeout(() => {

        envelope.classList.remove("open");

        isOpened = false;

        openHint.textContent = "♡ Tap the envelope to open your letter ♡";

        openButton.innerHTML = 'OPEN YOUR LETTER <span>♡</span>';

    }, 600);
}

// Click events

envelope.addEventListener("click", openLetter);

openButton.addEventListener("click", () => {

    if (isOpened) {
        letterOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
    } else {
        openLetter();
    }

});

closeButton.addEventListener("click", closeLetter);

// Close by clicking outside the letter

letterOverlay.addEventListener("click", (event) => {

    if (event.target === letterOverlay) {
        closeLetter();
    }

});

// Close with Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && letterOverlay.classList.contains("active")) {
        closeLetter();
    }

});


/* =========================
   BEAUTIFUL SNOW EFFECT
========================= */

const snowContainer = document.getElementById("snow-container");

const snowSymbols = ["❄", "❅", "❆", "•"];

const snowCount = window.innerWidth < 600 ? 30 : 65;

for (let i = 0; i < snowCount; i++) {

    const snow = document.createElement("span");

    snow.classList.add("snowflake");

    snow.textContent =
        snowSymbols[Math.floor(Math.random() * snowSymbols.length)];

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize =
        Math.random() * 12 + 7 + "px";

    snow.style.animationDuration =
        Math.random() * 8 + 7 + "s";

    snow.style.animationDelay =
        Math.random() * 10 + "s";

    snow.style.opacity =
        Math.random() * 0.6 + 0.2;

    snowContainer.appendChild(snow);

}


/* =========================
   RANDOM GOLDEN SPARKLES
========================= */

function createSparkle() {

    const sparkle = document.createElement("div");

    sparkle.textContent = "✦";

    sparkle.style.position = "fixed";

    sparkle.style.left = Math.random() * 100 + "vw";

    sparkle.style.top = Math.random() * 100 + "vh";

    sparkle.style.color = "#e8c47d";

    sparkle.style.fontSize = Math.random() * 12 + 8 + "px";

    sparkle.style.pointerEvents = "none";

    sparkle.style.zIndex = "1";

    sparkle.style.opacity = "0";

    sparkle.style.transition = "opacity 1s ease";

    document.body.appendChild(sparkle);

    requestAnimationFrame(() => {
        sparkle.style.opacity = "0.8";
    });

    setTimeout(() => {

        sparkle.style.opacity = "0";

        setTimeout(() => sparkle.remove(), 1000);

    }, 1800);

}

setInterval(createSparkle, 900);


/* =========================
   CONSOLE MESSAGE
========================= */

console.log("%cMade with love for Shalola ❤️",
    "color: #d9b46a; font-size: 18px; font-weight: bold;"
);

console.log("%cHappy New Year 2027! 🎄",
    "color: #e8c47d; font-size: 14px;"
);

/* ===== "I love you Shalola" harflari ===== */
const loveStars = document.getElementById("loveStars");
const colors = ["#ff5c8a", "#ffd166", "#7bdff2", "#c77dff", "#80ffb4", "#ff9e5e"];
const loveText = loveStars.textContent;
loveStars.setAttribute("aria-label", loveText);
loveStars.textContent = "";
[...loveText].forEach((letter, i) => {
    const span = document.createElement("span");
    span.textContent = letter;
    span.style.setProperty("--c", colors[i % colors.length]);
    span.style.animationDelay = Math.random() * 2 + "s";
    loveStars.appendChild(span);
});

/* ===== Sichqoncha harakatida qor ===== */
let lastFlake = 0;

function mouseSnow(x, y, count) {
    for (let i = 0; i < count; i++) {
        const flake = document.createElement("span");
        flake.className = "mouse-flake";
        flake.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
        flake.style.left = x + "px";
        flake.style.top = y + "px";
        flake.style.fontSize = Math.random() * 14 + 8 + "px";
        document.body.appendChild(flake);
        const dx = (Math.random() - 0.5) * 120;
        const dy = Math.random() * 100 + 30;
        flake.animate([
            { transform: "translate(-50%, -50%)", opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) rotate(360deg)`, opacity: 0 }
        ], { duration: 1200 + Math.random() * 800, easing: "ease-out" })
            .onfinish = () => flake.remove();
    }
}

document.addEventListener("pointermove", (e) => {
    if (Date.now() - lastFlake < 40) return;
    lastFlake = Date.now();
    mouseSnow(e.clientX, e.clientY, 3);
});
document.addEventListener("pointerdown", (e) => mouseSnow(e.clientX, e.clientY, 15));

/* ===== Xat hoshiyasi bezaklari ===== */
const card = document.querySelector(".letter-card");
const frame = document.createElement("div");
frame.className = "letter-frame";
card.before(frame);
frame.appendChild(card);

function decorate(className, text) {
    const el = document.createElement("span");
    el.className = className;
    el.textContent = text;
    frame.appendChild(el);
    return el;
}

function addBulb(left, top, i) {
    const bulb = decorate("bulb", "");
    bulb.style.left = left;
    bulb.style.top = top;
    bulb.style.setProperty("--c", colors[i % colors.length]);
    bulb.style.animationDelay = (i % 4) * 0.25 + "s";
}

for (let i = 1; i < 12; i++) {
    const pos = (i / 12) * 100 + "%";
    addBulb(pos, "8px", i);
    addBulb(pos, "calc(100% - 8px)", i + 1);
    addBulb("8px", pos, i + 2);
    addBulb("calc(100% - 8px)", pos, i + 3);
}

decorate("corner c1", "🎄");
decorate("corner c2", "🎄");
decorate("corner c3", "🎁");
decorate("corner c4", "🔔");
decorate("year-badge", "✨ Yangi yil 2027 ✨");
