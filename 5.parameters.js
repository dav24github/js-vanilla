let myName = "David"; // primitive -> passed by value

let person = {
  name: "John",
  lastname: "Doe",
}; // Object -> passed by referece

function lowerCasePrimitive(str) {
  str = str.toLocaleLowerCase();
  console.log("fn", str);
}

function lowerCaseObject(obj) {
  obj.name = obj.name.toLocaleLowerCase();
  obj.lastname = obj.lastname.toLocaleLowerCase();
  console.log("fn", obj);
}

// passed by value
console.log(myName);
lowerCasePrimitive(myName);
console.log(myName);

console.log("*****");

// passed by reference
console.log(person);
lowerCaseObject(person);
console.log(person);
