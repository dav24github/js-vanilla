// Generator function example (similar concept with yield)
function* generatePrimes(max) {
  let num = 2;
  while (num <= max) {
    yield num;
    num++;
    // Prime number checking logic here (simplified for brevity)
  }
}

const primeGenerator = generatePrimes(10);

console.log(primeGenerator.next()); // Output: { value: 2, done: false }
console.log(primeGenerator.next()); // Output: { value: 3, done: false }
// ... call next() repeatedly to get prime numbers
