// Closure with ...args
function createCounter(glob) {
  console.log("glob", glob);

  let count = 0;
  return function (...args) {
    count++;
    console.log(`Count: ${count}`, "Args:", args);
  };
}

const counter = createCounter("global");
counter(1); // Count: 1 Args: [1]
counter(2, 3);
counter(); // Count: 3 Args: []
