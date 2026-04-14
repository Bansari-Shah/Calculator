let display = document.getElementById("display");
let history = document.getElementById("history");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
  history.innerText = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    history.innerText = display.value;
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// Theme Toggle
let themeToggle = document.getElementById("themeToggle");
let body = document.body;

themeToggle.onclick = () => {
  body.classList.toggle("light");
  body.classList.toggle("dark");

  themeToggle.textContent =
    body.classList.contains("light") ? "☀️" : "🌙";
};

// Keyboard Support
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || "+-*/.%".includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    deleteLast();
  }
});