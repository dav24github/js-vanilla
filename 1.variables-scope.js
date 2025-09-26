let a = "global";
console.log("global", a);

function fun() {
  let a = "function";
  console.log("function", a);

  if (true) {
    let a = "block";
    console.log("block", a);
  }

  console.log("function", a);
}

fun();
