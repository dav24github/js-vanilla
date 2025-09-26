// Iterator
function createNumberIterator(start, end) {
  let current = start - 1;

  function next() {
    current++;
    if (current <= end) {
      return { value: current, done: false };
    } else {
      return { done: true };
    }
  }

  return {
    next,
  };
}

const numberIterator = createNumberIterator(1, 5);

console.log(numberIterator.next()); // Output: { value: 1, done: false }
console.log(numberIterator.next()); // Output: { value: 2, done: false }
console.log(numberIterator.next()); // Output: { value: 3, done: false }
console.log(numberIterator.next()); // Output: { value: 4, done: false }
console.log(numberIterator.next()); // Output: { value: 5, done: false }
console.log(numberIterator.next()); // Output: { done: true }
console.log(numberIterator.next()); // Output: { done: true }
// ... call next() repeatedly to iterate through numbers
