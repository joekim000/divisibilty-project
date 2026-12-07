const form = document.querySelector("#number-form");
const numberInput = document.querySelector("#user-number");
const outputScreen = document.querySelector("#output-screen");

// Reusable helper to print one paragraph line at a time
function printLine(text) {
  const line = document.createElement("p");
  line.textContent = text;
  outputScreen.append(line);
}

function handleSubmit(event) {
  event.preventDefault();
  outputScreen.innerHTML = ""; // Clears previous run when submitted again

  const num = Number(numberInput.value);

  // 1. Write your algorithm logic here
  // (Do your math, variables, and if/else checks first)

  // 2. Print out your step-by-step paragraphs at the end
  printLine(`Step one: You entered a dividend of ${num}`);
  printLine(`Step two: Every whole number is divisible by 1.`);
  printLine(`Final Result: ${num} ÷ 1 = ${num}`);

  numberInput.value = "";
}
form.addEventListener("submit", handleSubmit);

const randomBtn = document.querySelector("#random-btn");

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});

