import { isValidDividend } from "../helpers/helpers.js";
import { combineDigits, splitDigits } from "../helpers/digit-helpers.js";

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
  if (!isValidDividend(numberInput.value, -1e4, 1e4)) {
    printLine(
      "Not a valid input! Please enter an integer between -10,000 and 10,000.",
    );
    return;
  }

  const num = Number(numberInput.value);

  // 1. Write your algorithm logic here
  // (Do your math, variables, and if/else checks first)

  // 2. Print out your step-by-step paragraphs after each step of your algorithm

  printLine(`Step 1: You entered a dividend of ${num}`);

  const digits = splitDigits(num);

  printLine(`Step 2: Separate the dividend into single digits ${digits.join(', ')}`);
  numberInput.value = "";
  printLine(`Step 3: Digit Manipulation`);

  let testNum;
  const onesDigit = digits.slice(-1);
  const remainingDigits = digits.slice(0, -1);
  const twiceOnesDigit = 2 * onesDigit;
  const combinedRemainingDigits = combineDigits(remainingDigits);
  const divisibilityTest7 = combinedRemainingDigits - twiceOnesDigit;

  printLine(`- Pull out the ones digit: ${onesDigit}`);
  printLine(`- Multiply the ones digit by 2`);
  printLine(`- ${onesDigit} X 2 = ${twiceOnesDigit}`);
  printLine(`- Pull out the remaining digits: ${remainingDigits}`);
  printLine(`- Combine the remaining digits: ${combinedRemainingDigits}`);
  printLine(`- Subtract twice the ones digit from the remaining digits:`);
  printLine(
    `- ${combinedRemainingDigits} - (${onesDigit} X 2) = ${divisibilityTest7}`,
  );

  //Final result
  // printLine(
  //   `Final Result: ${num} ÷ 2 = ${Math.trunc(num / 2)} with a remainder of ${Math.abs(num % 2)}`,
  // );
}
form.addEventListener("submit", handleSubmit);

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
