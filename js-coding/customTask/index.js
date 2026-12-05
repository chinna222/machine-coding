function Task(taskFn) {
  this.status = "Pending";
  this.result = undefined;
  if (typeof taskFn === "function" && this.status === "Pending") {
    taskFn(this.complete.bind(this));
  } else {
    throw new TypeError("taskFn must be a function");
  }
}

Task.prototype.complete = function (result) {
  if (this.status !== "Pending") return;
  this.status = "Completed";
  this.result = result;
};

Task.prototype.getStatus = function () {
  return this.status;
};

Task.prototype.getResult = function () {
  return this.result;
};

const task = new Task((resolve) => {
  resolve("I am done");
  resolve();
  resolve();
});

const result = task.getResult();
console.log("final Result", result, "status", task.getStatus());
