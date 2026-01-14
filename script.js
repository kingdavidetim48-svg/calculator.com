const display = document.getElementById("input");
function appendValue(input) {
  display.value += input;
}
function clearDisplay() {
  display.value = "";
}
function calculate() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}
document.addEventListener("keydown", function (event) {
  let key = event.key;
  if (!isNaN(key) || "/+*.-".includes(key)) {
    appendValue(key);
  }
  if (key === "Enter" || key === "=") {
    calculate();
  }
  if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  }
  if (key === "Delete") {
    clearDisplay();
  }
});
