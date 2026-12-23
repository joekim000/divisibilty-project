import { isValidDividend } from "../helpers/helpers.js";
import { splitDigits, sumDigits } from "../helpers/digit-helpers.js";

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

  const num = Number(numberInput.value);
  if (!isValidDividend(numberInput.value)) {
    printLine(
      "Not a valid input! Please enter an integer between -1,000,000,000 and 1,000,000,000.",
    );
    return;
  }

  // 1. Write your algorithm logic here
  // (Do your math, variables, and if/else checks first)

  // 2. Print out your step-by-step paragraphs after each step of your algorithm

  printLine(`Step 1: You entered a dividend of ${num}`);

  const digits = splitDigits(num);

  printLine(`Step 2: Separate the dividend into single digits ${digits}`);
  numberInput.value = "";

  let digitSum = sumDigits(digits);
  printLine(`Step 3: Add up the digits to get the sum: ${digitSum}`);

  if (digitSum % 9 === 0) {
    printLine(`Step 4: ${digitSum} is divisible by 9.`);
  } else {
    printLine(`Step 4: ${digitSum} is not divisible by 9.`);
  }

  //Final result
  printLine(
    `Final Result: ${num} ÷ 9 = ${Math.trunc(num / 9)} with a remainder of ${Math.abs(num % 9)}`,
  );
}
form.addEventListener("submit", handleSubmit);

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
