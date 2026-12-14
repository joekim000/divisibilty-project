import { splitDigits, isValidDividend } from "./helpers.js";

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

  // Step 2: Separate the number into single digits.

  const digits = splitDigits(num);

  printLine(`Step 2: Separate the dividend into single digits ${digits}`);
  numberInput.value = "";

  // Step 3: Check the last digit to determine if divisibility of 10 is true

  const testNum = digits[digits.length - 1];
  printLine(`Step 3: Pull out the ones digit: ${testNum}`);

  //Step 4: Check to see if the testNum is divisible by 10

  printLine(`Step 4: Check if ${testNum} is divisible by 10`);
  if (testNum % 10 === 0) {
    printLine(`Step 5: ${testNum} is divisible by 10.`);
  } else {
    printLine(`Step 5: ${testNum} is not divisible by 10.`);
  }

  //Final result
  printLine(
    `Final Result: ${num} ÷ 10 = ${Math.trunc(num / 10)} with a remainder of ${num % 10}`,
  );
}
form.addEventListener("submit", handleSubmit);

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
