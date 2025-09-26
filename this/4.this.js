function wtfIsThis() {
  console.log("fn", this);
}
const person = {
  wtfIsThis,
};

const otherObj = {
  msg: "hi i'm otherObj",
};

// wtfIsThis(); // window
// person.wtfIsThis(); // person
// wtfIsThis.bind(otherObj)(); // otherObj

// *************************************************************

// *****************3.  IMPLICIT BINDING**********************
const person2 = {
  name: "John Doe",
  sayMyName: function () {
    console.log(`My name is ${this.name}`);
  },
};
// person2.sayMyName();
// ********************************************************

globalThis.name = "superman"; // globalThis apunta directamente al objeto global del entorno actual (browser:window, node:global, webWorker:self)
// *****************2. EXPLICIT BINDING**********************
function sayMyName() {
  console.log(`My name is ${this.name}`);
}

// sayMyName.call(person2);
// ********************************************************

// *****************1. NEW BINDIND**********************
function Person(name) {
  // this = {}
  this.name = name;
}

const p1 = new Person("John");
const p2 = new Person("Mary");

// console.log(p1.name);
// console.log(p2.name);
// ***************************************************

// *****************4. DEFAULT BINDIND**********************
// globalThis
sayMyName();
// ***************************************************
