import { splitDigits, addDigits, isValidDividend } from "./helpers.js";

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

  // Step 3: Take the sum of the single digits
  let digitSum = addDigits(digits);
  printLine(`Step 3: Add up the digits to get the sum: ${digitSum}`);

  //Step 4: Determine if  sum is divisible by 3
  if (digitSum % 3 === 0) {
    printLine(`Step 4: ${digitSum} is divisible by 3.`);
  } else {
    printLine(`Step 4: ${digitSum} is not divisible by 3.`);
  }

  //Final result
  printLine(
    `Final Result: ${num} ÷ 3 = ${Math.trunc(num / 3)} with a remainder of ${num % 3}`,
  );
}
form.addEventListener("submit", handleSubmit);

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
