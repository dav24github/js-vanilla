function createNamespace(namespaceName) {
  // Private variables and functions within the closure
  let privateData = "This is private data for " + namespaceName;

  function privateHelperFunction() {
    console.log("Private helper function called in", namespaceName);
  }

  // The public interface returned by the closure
  return {
    // Public methods that can access private variables and functions
    getPrivateData: function () {
      return privateData;
    },
    setPrivateData: function (newData) {
      privateData = newData;
      privateHelperFunction(); // Can call private functions
    },
    publicMethod: function () {
      console.log("Public method called in", namespaceName);
      privateHelperFunction();
    },
  };
}

// Generate instances of the namespace
const myModule = createNamespace("MyModule");
const anotherModule = createNamespace("AnotherModule");

// Interact with the generated namespaces
console.log(myModule.getPrivateData()); // Output: This is private data for MyModule
myModule.setPrivateData("New data for MyModule");
console.log(myModule.getPrivateData()); // Output: New data for MyModule
myModule.publicMethod(); // Output: Public method called in MyModule, then Private helper function called in MyModule

console.log("---");

console.log(anotherModule.getPrivateData()); // Output: This is private data for AnotherModule
anotherModule.publicMethod(); // Output: Public method called in AnotherModule, then Private helper function called in AnotherModule
