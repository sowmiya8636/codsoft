// Sounds
const clickSound = new Audio("sounds/click.mp3");
const successSound = new Audio("sounds/success.mp3");
const errorSound = new Audio("sounds/error.mp3");

let soundOn = true;
let history = [];

const display = document.getElementById("display");
const historyList = document.getElementById("historyList");
const splash = document.getElementById("splash");
const container = document.querySelector(".container");

// Splash delay
window.addEventListener("load", () => {
  setTimeout(() => {
    splash.style.display = "none";
    container.classList.remove("hidden");
  }, 2500);
});

// Vibration helper
function vibrate(ms) {
  if (navigator.vibrate) navigator.vibrate(ms);
}

// Sound player
function playSound(type) {
  if (!soundOn) return;
  const sound = type === "click" ? clickSound :
                type === "success" ? successSound :
                type === "error" ? errorSound : null;
  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }
}

// Append value to display
function appendValue(value) {
  display.value += value;
  playSound("click");
  vibrate(30);
}

// Clear display
function clearDisplay() {
  display.value = "";
  playSound("click");
  vibrate(20);
}

// Backspace
function backspace() {
  display.value = display.value.slice(0, -1);
  playSound("click");
  vibrate(20);
}

// Calculate result
function calculate() {
  try {
    const expression = display.value;
    const result = eval(expression);
    if (isNaN(result) || result === undefined) throw "Invalid";
    history.push(`${expression} = ${result}`);
    updateHistory();
    display.value = result;
    playSound("success");
    vibrate(40);
  } catch {
    display.value = "Error";
    playSound("error");
    vibrate(100);
  }
}

// Copy to clipboard
function copyResult() {
  if (display.value.trim() === "") return;
  navigator.clipboard.writeText(display.value)
    .then(() => {
      alert("Copied!");
    });
  playSound("click");
  vibrate(30);
}

// Update history panel
function updateHistory() {
  historyList.innerHTML = "";
  history.slice(-5).reverse().forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

// Sound toggle
document.getElementById("toggle-sound").addEventListener("click", () => {
  soundOn = !soundOn;
  const icon = soundOn ? "🔊" : "🔇";
  document.getElementById("toggle-sound").textContent = icon;
  playSound("click");
});

// Theme toggle
document.getElementById("toggle-theme").addEventListener("click", () => {
  document.body.classList.toggle("light");
  playSound("click");
  vibrate(40);
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;
  if ((/[\d\+\-\*\/\.\(\)]/).test(key)) {
    appendValue(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    backspace();
  } else if (key === "c" || key === "C") {
    clearDisplay();
  }
});
