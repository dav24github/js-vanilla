const arrowWtfIsThis = () => {
  console.log("=>", this);
};
arrowWtfIsThis(); // {} | Note: Node => {} (global()), Browser => Window

var obj = {
  number: 123,
  logArrow: () => console.log("=>", this),
};
obj.logArrow(); // Window
