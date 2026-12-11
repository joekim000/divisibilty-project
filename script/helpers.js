// helpers.js — Shared helper functions (standard function declarations only)

function splitDigits(num) {
  // Move your existing Math.abs + do...while digit-splitting logic here
  // and return the digits array
  const digits = [];
  let absNum = Math.abs(num);

  do {
    digits.unshift(absNum % 10);
    absNum = Math.floor(absNum / 10);
  } while (absNum > 0);
  return digits;
}

function splitTwoDigits(digits) {
  const testNum = [];
  if (digits.length === 1) {
    testNum.push(digits[digits.length - 1]);
  } else {
    for (let index = digits.length - 2; index <= digits.length - 1; index++) {
      testNum.push(digits[index]);
    }
  }
  return testNum;
}

function splitThreeDigits(digits) {
  const testNum = [];
  if (digits.length === 1) {
    testNum.push(digits[digits.length - 1]);
  } else if (digits.length === 2) {
    testNum.push(digits[digits.length - 2]);
    testNum.push(digits[digits.length - 1]);
  } else {
    for (let index = digits.length - 3; index <= digits.length - 1; index++) {
      testNum.push(digits[index]);
    }
  }
  return testNum;
}

function combineTwoDigits(testNum) {
  let combineTwoDigits = 0;
  for (let index = 0; index <= testNum.length - 1; index++) {
    combineTwoDigits += 10 ** (testNum.length - 1 - index) * testNum[index];
  }
  return combineTwoDigits;
}

function combineThreeDigits(testNum) {
  let combineThreeDigits = 0;
  for (let index = 0; index <= testNum.length - 1; index++) {
    combineThreeDigits += 10 ** (testNum.length - 1 - index) * testNum[index];
  }
  return combineThreeDigits;
}

function isDivisibleBy2(num) {
  // Pure math check returning true or false (helpful later for Rule 6)
  const digits = splitDigits(num);
  const testNum = digits[digits.length - 1];
  let isDivisible;

  if (testNum % 2 === 0) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}

function isDivisibleBy5(num) {
  const digits = splitDigits(num);
  const testNum = digits[digits.length - 1];
  let isDivisible;

  if (testNum % 5 === 0) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}

function isDivisibleBy10(num) {
  const digits = splitDigits(num);
  const testNum = digits[digits.length - 1];
  let isDivisible;

  if (testNum % 10 === 0) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}

function isDivisibleBy4(num) {
  const digits = splitDigits(num);
  const testNum = splitTwoDigits(digits);
  const combinedNum = combineTwoDigits(testNum);
  let isDivisible;

  if (combinedNum % 4 === 0) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}

function isDivisibleBy8(num) {
  const digits = splitDigits(num);
  const testNum = splitThreeDigits(digits);
  const combinedNum = combineThreeDigits(testNum);
  let isDivisible;

  if (combinedNum % 8 === 0) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}
