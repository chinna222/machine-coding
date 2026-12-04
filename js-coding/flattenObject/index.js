function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function flattenObject(obj, res = {}, path = "") {
  for (let [key, value] of Object.entries(obj)) {
    if (isObject(value)) {
      flattenObject(value, res, path ? path + "." + key : key);
    } else {
      if (path === "") {
        res[key] = value;
      } else {
        res[path + "." + key] = value;
      }
    }
  }
  return res;
}

// 1. Empty object
console.log("flattenObject({}) =>", flattenObject({}));
// {}

// 2. Already flat object
console.log("flattenObject({ a: 1, b: 2 }) =>", flattenObject({ a: 1, b: 2 }));
// { a: 1, b: 2 }

// 3. Single-level nesting
console.log(
  "flattenObject({ a: { b: 1 }, c: 2 }) =>",
  flattenObject({ a: { b: 1 }, c: 2 }),
);
// { "a.b": 1, c: 2 }

// 4. Deep nesting
console.log(
  "flattenObject({ a: { b: { c: { d: 10 } } } }) =>",
  flattenObject({ a: { b: { c: { d: 10 } } } }),
);
// { "a.b.c.d": 10 }

// 5. Multiple nested properties
console.log(
  "flattenObject({ a: { b: 1, c: 2 }, d: { e: 3 } }) =>",
  flattenObject({
    a: { b: 1, c: 2 },
    d: { e: 3 },
  }),
);
// { "a.b": 1, "a.c": 2, "d.e": 3 }

// 6. Falsy values
console.log(
  'flattenObject({ a: { b: false, c: 0 }, d: null, e: "" }) =>',
  flattenObject({
    a: { b: false, c: 0 },
    d: null,
    e: "",
  }),
);
// { "a.b": false, "a.c": 0, d: null, e: "" }

// 7. Empty nested objects
console.log(
  "flattenObject({ a: {}, b: 1 }) =>",
  flattenObject({ a: {}, b: 1 }),
);
// { b: 1 }

// 8. Arrays as property values
console.log(
  "flattenObject({ a: { b: [1, 2, 3] } }) =>",
  flattenObject({ a: { b: [1, 2, 3] } }),
);
// { "a.b": [1, 2, 3] }
