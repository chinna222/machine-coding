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

printNumbersWithDelay3();
