import { isValidDividend, isDivisibleBy } from "../helpers/helpers.js";

const form = document.querySelector("#number-form");
const numberInput = document.querySelector("#user-number");
const outputScreen = document.querySelector("#output-screen");
const randomBtn = document.querySelector("#random-btn");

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

  // 2. Print out your step-by-step paragraphs after each step of your algorithm

  printLine(`Step 1: You entered a dividend of ${num}`);

  const by2 = isDivisibleBy(num, 2);
  const by3 = isDivisibleBy(num, 3);

  if (by2 && by3) {
    printLine(
      `Step 2: ${num} is divisible by 2 (${by2}) and by 3 (${by3}), so it is divisible by 6.`,
    );
  } else {
    printLine(
      `Step 2: ${num} is divisible by 2 (${by2}) and by 3 (${by3}), so it is not divisible by 6.`,
    );
  }

  // Final result
  printLine(
    `Final Result: ${num} ÷ 6 = ${Math.trunc(num / 6)} with a remainder of ${Math.abs(num % 6)}`,
  );
}
form.addEventListener("submit", handleSubmit);

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
