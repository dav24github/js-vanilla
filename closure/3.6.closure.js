// Modules and function currying

function createMathModule() {
  const PI = 3.14159;

  function add(a, b) {
    return a + b;
  }

  function multiply(a, b) {
    return a * b;
  }

  // Function currying example: create a function for calculating area of a circle
  function circleArea(radius) {
    return function (multiplier = 1) {
      // Default multiplier of 1 for area
      return PI * Math.pow(radius, 2) * multiplier;
    };
  }

  return {
    add,
    multiply,
    circleArea,
  };
}

const mathModule = createMathModule();

console.log(mathModule.add(2, 3)); // Output: 5
console.log(mathModule.multiply(4, 5)); // Output: 20

const circleAreaCalculator = mathModule.circleArea(5); // radius 5

// reusability of circleAreaCalculator
console.log(circleAreaCalculator()); // Output: 78.53975 (area)
console.log(circleAreaCalculator(2)); // Output: 157.0795 (circumference with multiplier 2)

// PI variable is not directly accessible here because it's private to the closure
// console.log(PI); // ReferenceError
