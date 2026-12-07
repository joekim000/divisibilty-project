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

  const divisor = 2, digits = [];
  let quotient, i = 1, absNum = Math.abs(num);

  do {
    digits.unshift(absNum%10);
    absNum = Math.floor(absNum/10);
    i++;
  } while (absNum>0);

  printLine(`Step two: Separate the dividend into single digits ${digits}`);
  numberInput.value = "";

  // Step 3: Check the last digit to determine if divisibility of 2 is true
}
form.addEventListener("submit", handleSubmit);

const randomBtn = document.querySelector("#random-btn");

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
