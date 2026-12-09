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
  printLine(`Step 1: You entered a dividend of ${num}`);

  // Step 2: Separate the number into single digits.

  const digits = splitDigits(num);
  let absNum = Math.abs(num);

  printLine(`Step 2: Separate the dividend into single digits ${digits}`);
  numberInput.value = "";

  // Step 3: Check the last two digits to determine if divisibility of 4 is true

  const testNum = splitTwoDigits(digits);

  printLine(`Step 3: Pull out the last two digits: ${testNum}`);

  const combinedNum = combineTwoDigits(testNum);

  printLine(`Step 4: Check if ${combinedNum} is divisible by 4`);

  printLine(
    `Step 5: A number is divisible by 4 if you can divide it evenly by 2 twice.`,
  );

  if (combinedNum % 2 === 0) {
    printLine(`Step 6: ${combinedNum} ÷ 2 = ${Math.floor(combinedNum / 2)}`);
    if (combinedNum % 2 === 0 && (combinedNum / 2) % 2 === 0) {
      printLine(`Step 7: ${combinedNum / 2} ÷ 2 = ${combinedNum / 2 / 2}`);
    } else {
      printLine(`Step 7: ${combinedNum / 2} ÷ 2 = ${combinedNum / 2 / 2}`);
      printLine(`Step 8: ${combinedNum} is not divisible by 4`);
    }
  } else {
    printLine(`Step 6: ${combinedNum} ÷ 2 = ${combinedNum / 2}`);
    printLine(`Step 7: ${combinedNum} is not divisible by 4`);
  }

  /*printLine(`Step 6: ${combinedNum} ÷ 2 = ${Math.floor(num / 2)}`);

  printLine(
    `Step 7: ${Math.floor(combinedNum) / 2} ÷ 2 = ${Math.floor(num / 2)}`,
  );

  if (combinedNum % 4 === 0) {
    printLine(`Step 8: ${combinedNum} is divisible by 4.`);
  } else {
    printLine(`Step 8: ${combinedNum} is not divisible by 4.`);
  }*/

  //Final result
  printLine(
    `Final Result: ${num} ÷ 4 = ${Math.floor(num / 4)} with a remainder of ${Math.abs(num) % 4}`,
  );
}
form.addEventListener("submit", handleSubmit);

const randomBtn = document.querySelector("#random-btn");

randomBtn.addEventListener("click", () => {
  numberInput.value = Math.floor(Math.random() * 10000) + 1;
  form.requestSubmit();
});
