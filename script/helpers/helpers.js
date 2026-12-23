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

/**
 * - Checks whether a number is evenly divisible by a divisor.
 * - Example: isDivisibleBy(12, 3) -> true
 */
export function isDivisibleBy(num, divisor) {
  if (num % divisor === 0) {
    return true;
  } else {
    return false;
  }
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
