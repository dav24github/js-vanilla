// Partial application / Currying

const formatMoney =
  (prefix = "$", precision = 2) =>
  (number) =>
    prefix + number.toFixed(precision);

// pre-set or configure the formatter
const usdFormatter = formatMoney("$", 2);
const eurFormatter = formatMoney("€", 3);

console.log(usdFormatter(123.456)); // Output: $123.46
console.log(eurFormatter(789.0123)); // Output: €789.012
