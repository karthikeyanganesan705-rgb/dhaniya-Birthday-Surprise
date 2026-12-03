
// BIRTHDAY DATE: DECEMBER 10, 2026, MIDNIGHT IST
const birthdayTimestamp = new Date("2026-12-10T00:00:00+05:30").getTime();

function getISTDate() {
    return new Date(
        new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
    );
}

function showScreen(screenId) {
    document.getElementById("countdown-screen").classList.add("hidden");
    document.getElementById("birthday-screen").classList.add("hidden");
    document.getElementById("expired-screen").classList.add("hidden");

    document.getElementById(screenId).classList.remove("hidden");
}

// BEFORE BIRTHDAY: LIVE COUNTDOWN
function updateCountdown() {
    const distance = birthdayTimestamp - Date.now();

    if (distance <= 0) {
        clearInterval(countdownInterval);

        const istNow = getISTDate();

        if (
            istNow.getFullYear() === 2026 &&
            istNow.getMonth() === 11 &&
            istNow.getDate() === 10
        ) {
            showScreen("birthday-screen");
            startBirthdayCelebration();
        } else {
            showScreen("expired-screen");
        }

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

// ON BIRTHDAY: 3, 2, 1!
function startBirthdayCelebration() {
    const number = document.getElementById("count-number");
    const countdown = document.getElementById("three-countdown");
    const content = document.getElementById("birthday-content");

    let count = 3;

    const timer = setInterval(() => {
        count--;

        if (count > 0) {
            number.textContent = count;
            number.style.animation = "none";
            void number.offsetWidth;
            number.style.animation = "pop 0.8s ease";
        } else {
            clearInterval(timer);
            countdown.classList.add("hidden");
            content.classList.remove("hidden");
            launchFireworks();
        }
    }, 1000);
}

// FIREWORKS AND CONFETTI
function launchFireworks() {
    const colors = ["#e0aaff", "#c77dff", "#ffffff", "#ffb3ec", "#ffd166"];

    for (let burst = 0; burst < 9; burst++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.65;

            for (let i = 0; i < 35; i++) {
                const spark = document.createElement("div");
                const angle = Math.random() * Math.PI * 2;
                const distance = 50 + Math.random() * 130;

                spark.style.position = "fixed";
                spark.style.left = x + "px";
                spark.style.top = y + "px";
                spark.style.width = "6px";
                spark.style.height = "6px";
                spark.style.borderRadius = "50%";
                spark.style.background = colors[Math.floor(Math.random() * colors.length)];
                spark.style.boxShadow = "0 0 12px " + spark.style.background;
                spark.style.pointerEvents = "none";
                spark.style.zIndex = "9999";

                document.body.appendChild(spark);

                const dx = Math.cos(angle) * distance;
                const dy = Math.sin(angle) * distance;

                spark.animate([
                    { transform: "translate(0,0) scale(1)", opacity: 1 },
                    { transform: `translate(${dx}px,${dy}px) scale(0)`, opacity: 0 }
                ], {
                    duration: 1200,
                    easing: "ease-out"
                });

                setTimeout(() => spark.remove(), 1250);
            }
        }, burst * 450);
    }
}

// OPEN THE BIRTHDAY LETTER
document.addEventListener("DOMContentLoaded", () => {
    const istNow = getISTDate();

    if (
        istNow.getFullYear() === 2026 &&
        istNow.getMonth() === 11 &&
        istNow.getDate() === 10
    ) {
        showScreen("birthday-screen");
        startBirthdayCelebration();
    } else if (Date.now() < birthdayTimestamp) {
        showScreen("countdown-screen");
        updateCountdown();
        countdownInterval = setInterval(updateCountdown, 1000);
    } else {
        showScreen("expired-screen");
    }

    const openButton = document.getElementById("open-letter");

    if (openButton) {
        openButton.addEventListener("click", () => {
            document.getElementById("letter-content").classList.remove("hidden");
            openButton.style.display = "none";
        });
    }

    // PHOTO LIGHTBOX
    const photos = document.querySelectorAll(".photo-card img");
    const lightbox = document.getElementById("photo-lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const closeButton = document.getElementById("close-lightbox");

    photos.forEach(photo => {
        photo.addEventListener("click", () => {
            lightboxImage.src = photo.src;
            lightbox.classList.add("active");
        });
    });

    closeButton.addEventListener("click", () => {
        lightbox.classList.remove("active");
    });

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            lightbox.classList.remove("active");
        }
    });
});

let countdownInterval;
