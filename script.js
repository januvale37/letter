// =========================
// PASSWORD
// =========================

const correctPassword = "2207"; // Change this later

const passwordScreen = document.querySelector(".password-screen");
const welcomeScreen = document.querySelector(".welcome-screen");
const passwordInput = document.querySelector("#password");
const unlockButton = document.querySelector("#unlockButton");
const errorMessage = document.querySelector(".error");

unlockButton.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkPassword();
    }
});

function checkPassword() {

    if (passwordInput.value === correctPassword) {

        passwordScreen.style.display = "none";
        welcomeScreen.style.display = "block";

        errorMessage.style.display = "none";

    } else {

        errorMessage.textContent = "Wrong password ❤️ Try again.";
        errorMessage.style.display = "block";

        passwordInput.value = "";
        passwordInput.focus();
    }
}


// =========================
// ENVELOPE
// =========================

const envelope = document.querySelector(".envelope");
const envelopeContainer = document.querySelector(".envelope-container");
const letterContainer = document.querySelector(".letter-container");
const letter = document.querySelector(".letter");

envelopeContainer.addEventListener("click", openEnvelope);

function openEnvelope() {

    envelope.classList.add("open");

    // Wait for the envelope animation
    setTimeout(function () {

        welcomeScreen.style.display = "none";

        letterContainer.style.display = "flex";

        // Start letter animation
        setTimeout(function () {
            letter.classList.add("show");
        }, 100);

    }, 900);
}