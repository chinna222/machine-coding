function flatten(arr, res = []) {
  arr.forEach((arrItem) => {
    if (Array.isArray(arrItem)) {
      flatten(arrItem, res);
    } else {
      res.push(arrItem);
    }
  });
  return res;
}

// 1. Empty array
console.log("flatten([]) =>", flatten([]));
// Expected: []

// 2. Already flat array
console.log("flatten([1, 2, 3]) =>", flatten([1, 2, 3]));
// Expected: [1, 2, 3]

// 3. Single-level nesting
console.log("flatten([1, [2, 3], 4]) =>", flatten([1, [2, 3], 4]));
// Expected: [1, 2, 3, 4]

// 4. Multiple levels of nesting
console.log("flatten([1, [2, [3, [4]]], 5]) =>", flatten([1, [2, [3, [4]]], 5]));
// Expected: [1, 2, 3, 4, 5]

// 5. Multiple nested arrays
console.log(
  "flatten([[1, 2], [3, 4], [5, 6]]) =>",
  flatten([
    [1, 2],
    [3, 4],
    [5, 6],
  ])
);
// Expected: [1, 2, 3, 4, 5, 6]

// 6. Nested empty arrays
console.log("flatten([[], [1], [], [2, []]]) =>", flatten([[], [1], [], [2, []]]));
// Expected: [1, 2]

// 7. Only empty arrays
console.log("flatten([[], [[]], [[[]]]]) =>", flatten([[], [[]], [[[]]]]));
// Expected: []

// 8. Falsy values
console.log(
  'flatten([0, [false, null], [undefined, ""]]) =>',
  flatten([0, [false, null], [undefined, ""]])
);
// Expected: [0, false, null, undefined, ""]

// 9. Mixed data types
console.log(
  'flatten([1, ["hello", [true, 42]], "world"]) =>',
  flatten([1, ["hello", [true, 42]], "world"])
);
// Expected: [1, "hello", true, 42, "world"]

// 10. Objects inside arrays
console.log(
  "flatten([1, [{ a: 2 }, [3, { b: 4 }]]]) =>",
  flatten([1, [{ a: 2 }, [3, { b: 4 }]]])
);
// Expected: [1, { a: 2 }, 3, { b: 4 }]

// 11. Deeply nested single element
console.log("flatten([[[[[1]]]]]) =>", flatten([[[[[1]]]]]));
// Expected: [1]

// 12. Preserve element order
console.log(
  "flatten([[1, [2]], 3, [4, [5, 6]], 7]) =>",
  flatten([[1, [2]], 3, [4, [5, 6]], 7])
);
// Expected: [1, 2, 3, 4, 5, 6, 7]
