// Event handlers with preserved state

function eventHandler(name) {
  function greet() {
    console.log("Hello, " + name + "!");
  }

  return greet;
}

const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");

button1.addEventListener("click", eventHandler("Alice"));
button2.addEventListener("click", eventHandler("Bob"));

// Clicking button1 or button2 will now log the corresponding greeting message
