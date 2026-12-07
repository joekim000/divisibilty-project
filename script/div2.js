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

  // 2. Print out your step-by-step paragraphs after each step of your algorithm

  // Step one: Print out the dividend
  printLine(`Step one: You entered a dividend of ${num}`);

  // Step 2: Separate the number into single digits.

  const digits = [];
  let absNum = Math.abs(num);

  do {
    digits.unshift(absNum % 10);
    absNum = Math.floor(absNum / 10);
  } while (absNum > 0);

  printLine(`Step two: Separate the dividend into single digits ${digits}`);
  numberInput.value = "";

  // Step 3: Check the last digit to determine if divisibility of 2 is true

  const testNum = digits[digits.length - 1];
  printLine(`Step 3: Pull out the ones digit: ${testNum}`);

  //Step 4: Check to see if the testNum is divisible by 2

  let isDivisible;
  printLine(`Step 4: Check if ${testNum} is divisible by 2`);
  if (testNum % 2 === 0) {
    isDivisible = true;
    printLine(`Step 5: ${testNum} is divisible by 2.`);
  } else {
    isDivisible = false;
    printLine(`Step 5: ${testNum} is not divisible by 2.`);
  }

  //Final result
  printLine(
    `Final Result: ${num} ÷ 2 = ${Math.floor(num / 2)} with a remainder of ${Math.abs(num) % 2}`,
  );
}
form.addEventListener("submit", handleSubmit);

const randomBtn = document.querySelector("#random-btn");

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 100000) + 1;
  form.requestSubmit();
});
