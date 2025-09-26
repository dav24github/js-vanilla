// Debounce example
function debounce(func, delay) {
  let timeout;

  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      // this is Window in this context
      func.apply(this, args);
    }, delay);
  };
}

const debouncedSearch = debounce(function (searchTerm) {
  console.log("Debounced Search for:", searchTerm);
}, 500); // Delay execution by 500ms after last keystroke

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function (event) {
  debouncedSearch(event.target.value);
});

// ***********************************************************************

// Throttling example
function throttle(func, limit) {
  let lastFunc;
  let lastRan;

  return function (...args) {
    if (!lastRan) {
      func.apply(this, args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(() => {
        if (Date.now() - lastRan >= limit) {
          func.apply(this, args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
}

const throttledSearch = throttle(function (searchTerm) {
  console.log("Throttled Search for:", searchTerm);
}, 1000); // Allow search every 1000ms

const searchInput2 = document.getElementById("searchInput2");

searchInput2.addEventListener("keyup", function (event) {
  throttledSearch(event.target.value);
});
