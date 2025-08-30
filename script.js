
const lights = document.querySelectorAll(".light");
const startBtn = document.querySelector(".start");
const stopBtn = document.querySelector(".stop");

let currentIndex = 0;
let intervalId = null;

function changeLight() {
    lights.forEach(light => light.classList.remove("active"));
    lights[currentIndex].classList.add("active");
    currentIndex = (currentIndex + 1) % lights.length;
}

// Start button event
startBtn.addEventListener("click", () => {
    if (!intervalId) {
        changeLight(); // show first immediately
        intervalId = setInterval(changeLight, 2000);
    }
});

// Stop button event
stopBtn.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
});
