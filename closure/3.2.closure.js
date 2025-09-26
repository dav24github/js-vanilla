// ****************************************************************************
// IIFE (Immediately Invoke Function Expression)
const priverCounter = (() => {
  let count = 0;
  console.log("init value:", count);

  return () => {
    count += 1;
    console.log(count);
  };
})();

// console.log(count); // Error, count is a local scope
priverCounter();
priverCounter();
priverCounter();
priverCounter();
