function User(name, age) {
  this.name = name;
  this.age = age;
}

const mahashwin = new User("Mahashwin", 4);

// `new User("Mahashwin", 4)` does the following:
// 1. Creates a new empty object.
// 2. Sets that object's [[Prototype]] to User.prototype.
// 3. Calls User with `this` bound to the new object, so
//    `this.name` and `this.age` are assigned on it.
// 4. Returns the new object (unless the constructor explicitly
//    returns a different object, in which case that one is returned).

console.log(mahashwin);

function updateValue(instance, newValue) {
  if (instance.currentValue === newValue) {
    return;
  }
  instance.currentValue = newValue;
  if (typeof instance.cb === "function") {
    instance.cb(newValue);
  }
}

function Counter(initialValue = 0, cb) {
  this.initialValue = initialValue;
  this.currentValue = initialValue;
  this.cb = cb;
}

Counter.prototype.increment = function () {
  updateValue(this, this.currentValue + 1);
};

Counter.prototype.decrement = function () {
  updateValue(this, this.currentValue - 1);
};

Counter.prototype.incrementBy = function (incrementBy) {
  updateValue(this, this.currentValue + incrementBy);
};

Counter.prototype.reset = function () {
  updateValue(this, this.initialValue);
};

Counter.prototype.getValue = function () {
  return this.currentValue;
};
const counter = new Counter(0, (value) => {
  console.log("Value changed:", value);
});

counter.increment(); // Value changed: 1
counter.incrementBy(5); // Value changed: 6
counter.decrement(); // Value changed: 5
counter.reset(); // Value changed: 0
