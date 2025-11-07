
// Function to reduce a number to a single digit.
const reduceToSingleDigit = (num: number): number => {
  let sum = num;
  while (sum > 9) {
    sum = sum
      .toString()
      .split('')
      .map(Number)
      .reduce((a, b) => a + b, 0);
  }
  return sum;
};

// Psychic Number: from the day of birth.
export const calculatePsychicNumber = (day: number): number => {
  return reduceToSingleDigit(day);
};

// Destiny Number: from the full date of birth (day, month, year).
export const calculateDestinyNumber = (day: number, month: number, year: number): number => {
  const fullDateStr = `${day}${month}${year}`;
  const fullDateSum = fullDateStr.split('').map(Number).reduce((a, b) => a + b, 0);
  return reduceToSingleDigit(fullDateSum);
};

// Name Number (Chaldean system).
const chaldeanMap: { [key: string]: number } = {
  a: 1, i: 1, j: 1, q: 1, y: 1,
  b: 2, k: 2, r: 2,
  c: 3, g: 3, l: 3, s: 3,
  d: 4, m: 4, t: 4,
  e: 5, h: 5, n: 5, x: 5,
  u: 6, v: 6, w: 6,
  o: 7, z: 7,
  f: 8, p: 8,
};

export const calculateNameNumber = (name: string): number => {
  const nameSum = name
    .toLowerCase()
    .split('')
    .filter(char => char in chaldeanMap)
    .map(char => chaldeanMap[char])
    .reduce((a, b) => a + b, 0);
  
  return reduceToSingleDigit(nameSum);
};
