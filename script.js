
const openButton = document.getElementById("openGreeting");
const welcomeScreen = document.getElementById("welcome");
const greetingPage = document.getElementById("greeting");
const snowContainer = document.getElementById("snow");

// Open Christmas greeting
openButton.addEventListener("click", () => {
    welcomeScreen.classList.add("hide");

    greetingPage.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Create falling snowflakes

function createSnowflakes() {
    const totalSnowflakes = 65;

    for (let i = 0; i < totalSnowflakes; i++) {
        const snowflake = document.createElement("span");

        snowflake.className = "snowflake";
        snowflake.textContent = Math.random() > 0.5 ? "❄" : "✧";

        snowflake.style.left = Math.random() * 100 + "%";
        snowflake.style.fontSize =
            (Math.random() * 12 + 7) + "px";

        snowflake.style.animationDuration =
            (Math.random() * 9 + 6) + "s";

        snowflake.style.animationDelay =
            (Math.random() * -15) + "s";

        snowflake.style.opacity =
            Math.random() * 0.7 + 0.2;

        snowContainer.appendChild(snowflake);
    }
}

createSnowflakes();

