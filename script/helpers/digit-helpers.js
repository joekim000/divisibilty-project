export function isDivisibleBy2(num) {
  const numArray = splitIntegerDigits(num);

  if (numArray.at(-1) % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

export function isDivisibleBy3(num) {
  const numArray = splitIntegerDigits(num);
  const digitSum = sumDigits(numArray);

  if (digitSum % 3 === 0) {
    return true;
  } else {
    return false;
  }
}

// ============================================================================
// Digit Manipulation
// ============================================================================

/**
 * Splits an integer into an array of its individual base-10 digits in left-to-right order.
 * Example: splitDigits(1234) -> [1, 2, 3, 4]
 */
export function splitDigits(num) {
  const digits = [];
  let absNum = Math.abs(num);

  do {
    digits.unshift(absNum % 10);
    absNum = Math.floor(absNum / 10);
  } while (absNum > 0);
  return digits;
}

/**
 * - Sums integers in an array using a reducer callback.
 * Example: sumDigits([1, -2, 3]) -> 2
 */
export function sumDigits(array) {
  const addition = (acc, num) => {
    return acc + num;
  };
  return array.reduce(addition, 0);
}

/**
 * Combines an array of single-digit integers into a single base-10 integer using a reducer callback.
 * Example: combineDigits([1, 2, 3]) -> 123
 */
export function combineDigits(array) {
  const calculateDigits = (acc, digit) => {
    return acc * 10 + digit;
  };
  return array.reduce(calculateDigits, 0);
}