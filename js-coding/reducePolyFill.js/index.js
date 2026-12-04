Array.prototype.myReduce = function (callback, initialValue) {
  const arr = this;
  const hasInitialValue = arguments.length >= 2;
  if (!hasInitialValue && arr.length === 0) {
    throw new TypeError("Reduce of empty array with no initial value");
  }
  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }
  const firstValidIndex = arr.findIndex((ele, index, arr) => {
    if (index in arr) {
      return true;
    }
  });
  let acc = hasInitialValue ? initialValue : arr[firstValidIndex];
  const startIndex = hasInitialValue ? 0 : firstValidIndex + 1;
  for (let i = startIndex; i < arr.length; i++) {
    if (!(i in arr)) {
      continue;
    } else {
      acc = callback(acc, arr[i], i, arr);
    }
  }
  return acc;
};

const ans1 = [, , 10, , 20, 30].myReduce((acc, curr) => acc + curr);
console.log(ans1);
// 6

// myReduce([1, 2, 3], (acc, curr) => acc + curr, 100);
// // 106

// myReduce([1, 2, 3], (acc, curr) => acc * curr, 1);
// 6
