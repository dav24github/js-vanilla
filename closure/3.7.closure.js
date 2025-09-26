// Memoization

import { sleep } from "../_util.js";

async function calculate(a, b) {
  await sleep(1000); // Simulate a delay
  return a + b;
}

function createFibonacciMemoizer(n) {
  const cache = {};

  async function fibonacci(n) {
    if (n === 0 || n === 1) {
      return n;
    }

    if (cache[n]) {
      console.log(`Fibonacci(${n}) retrieved from cache`);
      return cache[n];
    }

    const result = await calculate(
      await fibonacci(n - 1),
      await fibonacci(n - 2)
    );
    cache[n] = result;
    return result;
  }

  return fibonacci;
}

const fibonacciMemoized = createFibonacciMemoizer();

console.log(await fibonacciMemoized(10)); // Output: 5 (calculated and stored in cache)
console.log("****");
console.log(await fibonacciMemoized(5)); // Output: 5 (retrieved from cache, no recalculation)
console.log(await fibonacciMemoized(8)); // Output: 21 (retrieved from cache, no recalculation)
console.log(await fibonacciMemoized(10)); // Output: 55 (retrieved from cache, no recalculation)
