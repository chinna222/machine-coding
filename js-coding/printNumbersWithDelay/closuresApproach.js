function printNumbersWithDelay() {
  for (var i = 1; i <= 10; i++) {
    (function (i) {
      setTimeout(() => {
        console.log(i);
      }, i * 2000);
    })(i);
  }
}

printNumbersWithDelay();
