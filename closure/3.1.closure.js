// "A closure is a function having access to the parent scope,
// **Even after the parent function has closed**."

// global scope
let x = 1;

const parentFunction = () => {
  // local  scope
  let myValue = 2; // local  scope !!
  console.log("line:7", x);
  console.log("line:8", myValue);

  const childFunction = () => {
    console.log("line:12", (x += 5));
    console.log("line:13", (myValue += 1));
  };

  return childFunction;
};

const result = parentFunction();

result(); // 6 3
result(); // 11 4
result(); // 16 5

console.log(x);
console.log(myValue); // Error
// myValue is a private variable that only have access from a childFunction

// call  stack
// stack memory
// heap memory
