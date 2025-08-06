export function capitalize(str) {
  if (!str) return '';
  return str[0].toUpperCase() + str.slice(1);
}

export function reverseString(str) {
    return str.split('').reverse().join('')
}

export const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  divide: (a, b) => a / b,
  multiply: (a, b) => a * b,
};

export function caesarCipher(str, shift) {
  return str
    .split('')
    .map((char) => {
      const isUpper = char >= 'A' && char <= 'Z';
      const isLower = char >= 'a' && char <= 'z';

      if (!isUpper && !isLower) return char; // leave non-letters unchanged

      const base = isUpper ? 65 : 97; // ASCII for 'A' or 'a'
      const shiftedCode =
        ((char.charCodeAt(0) - base + shift) % 26) + base;

      return String.fromCharCode(shiftedCode);
    })
    .join('');
}

export function analyzeArray(arr) {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }

  return {
    average: sum / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  };
}