function Person(fName, lName) {
  this.firstName = fName;
  this.lastName = lName;
}

const person1 = new Person("Bruce", "Wayne");
const person2 = new Person("Clark", "Kent");

/* person1.getFullName = function () {
  return this.firstName + " " + this.lastName;
}; */

// console.log(person1.getFullName()); // ok
// console.log(person2.getFullName()); // error

Person.prototype.getFullName = function () {
  return this.firstName + " " + this.lastName;
};

// console.log(person1.getFullName());
// console.log(person2.getFullName());

// **************PROTOTYPE INHEIRTANCE
function SuperHero(fName, lName) {
  // this = {} from new
  Person.call(this, fName, lName);
  this.isSuperHero = true;
}
SuperHero.prototype.fightCrime = function () {
  console.log("Fighting crime");
};

SuperHero.prototype = Object.create(Person.prototype);
SuperHero.prototype.constructor = SuperHero;

const batman = new SuperHero("Bruce", "Wayne");

console.log(batman.getFullName());
