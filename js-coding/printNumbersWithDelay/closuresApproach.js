function printNumbersWithDelay() {
  for (var i = 1; i <= 10; i++) {
    (function (i) {
      setTimeout(() => {
        console.log(i);
      }, i * 2000);
    })(i);
  }
}

function printNumbersWithDelay2() {
  for (var i = 1; i <= 10; i++) {
    setTimeout(
      (i) => {
        console.log(i);
      },
      i * 2000,
      i,
    );
  }
}

function printNumbersWithDelay3() {
  let counter = 1;
  const intervalId = setInterval(() => {
    console.log(counter);
    if (counter === 10) {
      clearInterval(intervalId);
    }
    counter++;
  }, 2000);
}

function printNumbersWithDelay4(num = 1) {
  setTimeout(() => {
    console.log(num);
    const number = num + 1;
    num < 10 && printNumbersWithDelay4(number);
  }, 2000);
}

function delayFn(delay) {
  const promise = new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, delay);
  });
  return promise;
}

async function printNumbersWithDelay5() {
  for (let i = 1; i <= 10; i++) {
    await delayFn(2000);
    console.log(i);
  }
}

// printNumbersWithDelay5();

async function repeat(cb, num, delay) {
  for (let i = 0; i < num; i++) {
    await delayFn(delay);
    cb();
  }
}

repeat(
  () => {
    console.log("Hello");
  },
  3,
  2000,
);
