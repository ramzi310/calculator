const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const themeSwitch = document.getElementById("switch");

let currentInput = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.id === "clear") {
      currentInput = "";
    } else if (btn.id === "equals") {
      try {
        currentInput = eval(currentInput).toString();
      } catch {
        currentInput = "Error";
      }
    } else {
      currentInput += btn.textContent;
    }
    display.value = currentInput;
  });
});

themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});
