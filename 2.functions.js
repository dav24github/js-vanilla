let a = "";

function hoc(fun) {
  fun();
  return function () {
    a = a + " + hoc";
  };
}

const fun = function () {
  a = "simple function";
  return a;
};

console.log(a);
hoc(fun)();
console.log(a);

// CallBacks
// Sync
const numbers = [1, 2, 3, 4, 5];
numbers.sort((a, b) => b - a);

// Async
// * E.g. fetch functions
// * callback hell !
fetchCurrentUsers("url", function (result) {
  fetchCurrentUserId("url", function (result) {
    fetchCurrentUserInterest("url", function (result) {
      fetchCurrentUserTags("url", function (result) {
        fetchCurrentUserDescription("url", function (result) {
          // Finally display the data
        });
      });
    });
  });
});

// SOLUTION Promises:
fetchCurrentUsers("url")
  .then((result) => {
    return fetchCurrentUserId("url");
  })
  .then((result) => {
    return fetchCurrentUserInterest("url");
  })
  .then((result) => {
    return fetchCurrentUserTags("url");
  })
  .then((result) => {
    return fetchCurrentUserDescription("url");
  })
  .then((result) => {
    // Finally display the data
  })
  .catch((error) => {
    console.error(error);
  });
