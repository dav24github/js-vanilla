// IMPORTANT:
// * TIMERS and Intervals are not part of JS language. They are implemented by the browser
// * setTimeout delay is not guaranteed. It is the minimum delay
// * setInterval (includes the time taken to execute the callback) = setTimeout + recursion (dynamic delay and more delay guarantee)

// SET TIMEOUT
const logger = (text, arg2, arg3) => {
  console.log(text, arg2, arg3);
};

// console.log("past");
// // setTimeout(() => logger("5 seconds in the future"), 5000);
// setTimeout(logger, 5000, "5 seconds in the future", "arg2", "arg3");
// console.log("present");

// callback hell !
// setTimeout(() => {
//   console.log("2 seconds in the future");
//   setTimeout(() => {
//     console.log("4 seconds in the future");
//     setTimeout(() => {
//       console.log("6 seconds in the future");
//       setTimeout(() => {
//         console.log("8 seconds in the future");
//       }, 2000);
//     }, 2000);
//   }, 2000);
// }, 2000);

// ***************************************************************

// INTERVALS
const intervalId = setInterval(
  logger,
  1000,
  "5 seconds in the future",
  "arg2",
  "arg3"
);

setTimeout(() => {
  clearInterval(intervalId);
}, 10000);

// ***************************************************************

// PROMISE
// const promise = new Promise((resolve, reject) => {
//   // Do something async here

//   if (isOk) {
//     resolve("success");
//   } else {
//     reject("failure");
//   }
// });

// promise.then().catch();

// async function asyncFun() {
//   try {
//     const result = await promise;
//   } catch (error) {}
// }

// // PROMISES - Static methods
// Promise.all([fetchCurrentUsers("url"), fetchCurrentUserId("url")])
//   .then((result) => {
//     // result is an array of results
//   })
//   .catch((error) => {
//     console.error(error);
//   });

// Promise.allSettled([fetchCurrentUsers("url"), fetchCurrentUserId("url")])
//   .then((results) => {
//     results.forEach((result) => {
//       if (result.status === "fulfilled") {
//         // Handle successful result
//       } else {
//         // Handle error
//       }
//     });
//   })
//   .catch((error) => {
//     console.error(error);
//   });

// Promise.race([fetchCurrentUsers("url"), fetchCurrentUserId("url")])
//   .then((result) => {
//     // result of the first promise fullfilled or rejected
//   })
//   .catch((error) => {
//     console.error(error);
//   });

// ***************************************************************

// Async / Await
async function fetchCurrentUsers(url) {
  // Simulating an asynchronous operation using setTimeout
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["User1", "User2", "User3"]);
    }, 2000); // Simulate a 2-second delay
  });
}

async function fetchData() {
  try {
    const users = await fetchCurrentUsers("url");
    console.log(users);
  } catch (error) {
    console.error(error);
  }
}
fetchData();

// Secuencial
const users = await fetchCurrentUsers("url");
const items = await fetchCurrentItems("url");

// Concurrent
const users1 = fetchCurrentUsers("url");
const items1 = fetchCurrentItems("url");

console.log(await users1, await items1);

// Parallel
// => Promise all + async await + sync actions
