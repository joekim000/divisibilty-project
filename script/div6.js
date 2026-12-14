import { isDivisibleBy6, isValidDividend } from "./helpers.js";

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

  // Step one: Print out the dividend
  printLine(`Step 1: You entered a dividend of ${num}`);

  // Step 2: Check if  dividend is divisible by 2 and 3
  if (isDivisibleBy6(num)) {
    printLine(`Step 2: ${num} is divisible by both 2 and 3.`);
  } else {
    printLine(`Step 2: ${num} is not divisible by both 2 and 3.`);
  }

  //Final result
  printLine(
    `Final Result: ${num} ÷ 6 = ${Math.trunc(num / 6)} with a remainder of ${num % 6}`,
  );
}
form.addEventListener("submit", handleSubmit);

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
