const obj = {
  name: "David",
  lastname: "Escalante",
  printName() {
    console.log(this);
  },
};
const obj2 = {
  name: "David",
  lastname: "Escalante",
  printName: () => {
    console.log(this);
  },
};

obj.printName();
obj2.printName();

// prototype chain
