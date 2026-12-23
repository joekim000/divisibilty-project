import { isValidDividend } from "../helpers/helpers.js";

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
  if (!isValidDividend(numberInput.value)) {
    printLine(
      "Not a valid input! Please enter an integer between -1,000,000,000 and 1,000,000,000.",
    );
    return;
  }

  const num = Number(numberInput.value);

  // 1. Write your algorithm logic here
  // (Do your math, variables, and if/else checks first)

  // 2. Print out your step-by-step paragraphs at the end
  printLine(`Step 1: You entered a dividend of ${num}`);
  printLine(`Step 2: Every integer is divisible by 1.`);
  printLine(
    `Final Result: ${num} ÷ 1 = ${Math.trunc(num / 1)} with a remainder of ${Math.abs(num % 1)}`,
  );

  numberInput.value = "";
}
form.addEventListener("submit", handleSubmit);

const randomBtn = document.querySelector("#random-btn");

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
