Array.prototype.myReduce = function (callback, initialValue) {};

function myReduce(arr, callback, initialValue) {
  const hasInitialValue = arguments.length >= 3;
  let acc = hasInitialValue ? initialValue : arr[0];
  const startIndex = hasInitialValue ? 0 : 1;
  for (let i = startIndex; i < arr.length; i++) {
    acc = callback(acc, arr[i]);
  }
  return acc;
}

const ans1 = myReduce([1, 2, 3], (acc, curr) => acc + curr);
console.log(ans1);
// 6

myReduce([1, 2, 3], (acc, curr) => acc + curr, 100);
// 106

myReduce([1, 2, 3], (acc, curr) => acc * curr, 1);
// 6
