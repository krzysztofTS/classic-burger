const MIN = 0;
const MAX = 99;

document.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  const counter = button.parentElement;
  const buttons = counter.querySelectorAll(":scope > button");
  if (buttons.length !== 2 || !counter.closest("article")) return;

  const display = [...counter.children].find((el) => el.tagName !== "BUTTON");
  if (!display) return;

  const isMinus = button === buttons[0];
  const isPlus = button === buttons[1];

  let value = parseInt(display.textContent, 10);
  if (Number.isNaN(value)) value = MIN;

  if (isPlus && value < MAX) value++;
  if (isMinus && value > MIN) value--;

  display.textContent = value;
});
