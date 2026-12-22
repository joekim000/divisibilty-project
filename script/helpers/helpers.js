/**
 * - Validates whether a trimmed input string parses to an integer within [min, max].
 * - Example: isValidDividend("42") -> true
 */
export function isValidDividend(input, min = -1e9, max = 1e9) {
  const rawInput = input.trim();
  const num = Number(rawInput);

  if (rawInput === "" || !Number.isInteger(num) || num < min || num > max) {
    return false;
  }
  return true;
}

export function splitDigits(num) {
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

export function addDigits(digits) {
  let digitSum = 0;
  for (let index = 0; index < digits.length; index++) {
    digitSum += digits[index];
  }
  return digitSum;
}

export function splitTwoDigits(digits) {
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

export function splitThreeDigits(digits) {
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

export function combineTwoDigits(testNum) {
  let combineTwoDigits = 0;
  for (let index = 0; index <= testNum.length - 1; index++) {
    combineTwoDigits += 10 ** (testNum.length - 1 - index) * testNum[index];
  }
  return combineTwoDigits;
}

export function combineThreeDigits(testNum) {
  let combineThreeDigits = 0;
  for (let index = 0; index <= testNum.length - 1; index++) {
    combineThreeDigits += 10 ** (testNum.length - 1 - index) * testNum[index];
  }
  return combineThreeDigits;
}

export function isDivisibleBy2(num) {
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

export function isDivisibleBy5(num) {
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

export function isDivisibleBy10(num) {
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

export function isDivisibleBy4(num) {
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

export function isDivisibleBy8(num) {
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

export function isDivisibleBy3(num) {
  const digits = splitDigits(num);
  let digitSum = addDigits(digits);
  let isDivisible;

  if (digitSum % 3 === 0) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}

export function isDivisibleBy6(num) {
  let isDivisible;
  if (isDivisibleBy2(num) && isDivisibleBy3(num)) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}

export function isDivisibleBy9(num) {
  const digits = splitDigits(num);
  let digitSum = addDigits(digits);
  let isDivisible;

  if (digitSum % 9 === 0) {
    isDivisible = true;
  } else {
    isDivisible = false;
  }
  return isDivisible;
}
