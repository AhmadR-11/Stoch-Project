// Factorial for counting methods
export const factorial = (n) => {
  if (n < 0) return 0;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};

// Format probability to percentage
export const toPct = (val) => (val * 100).toFixed(2) + '%';
