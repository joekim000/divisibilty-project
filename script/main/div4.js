import { isValidDividend } from "../helpers/helpers.js";
import { splitDigits, combineDigits } from "../helpers/digit-helpers.js";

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

  const digits = splitDigits(num);

  printLine(`Step 2: Separate the dividend into single digits ${digits}`);
  numberInput.value = "";

  const testNum = digits.slice(-2);

  printLine(`Step 3: Pull out the last two digits: ${testNum}`);

  const combinedNum = combineDigits(testNum);

  printLine(`Step 4: Check if ${combinedNum} is divisible by 4`);

  printLine(
    `Step 5: A number is divisible by 4 if you can divide it evenly by 2 twice.`,
  );

  if (combinedNum % 2 === 0) {
    printLine(`Step 6: ${combinedNum} ÷ 2 = ${Math.floor(combinedNum / 2)}`);
    if ((combinedNum / 2) % 2 === 0) {
      printLine(`Step 7: ${combinedNum / 2} ÷ 2 = ${combinedNum / 2 / 2}`);
    } else {
      printLine(`Step 7: ${combinedNum / 2} is not divisible by 2`);
      printLine(`Step 8: ${combinedNum} is not divisible by 4`);
    }
  } else {
    printLine(`Step 6: ${combinedNum} is not divisible by 2`);
    printLine(`Step 7: ${combinedNum} is not divisible by 4`);
  }

  //Final result
  printLine(
    `Final Result: ${num} ÷ 4 = ${Math.trunc(num / 4)} with a remainder of ${Math.abs(num % 4)}`,
  );
}
form.addEventListener("submit", handleSubmit);

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
