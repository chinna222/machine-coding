function Task(taskFn) {
  if (typeof taskFn !== "function") {
    throw new TypeError("taskFn must be a function");
  }

  this.status = "Pending";
  this.result = undefined;
  this.onFulfilledCallbacks = [];
  this.onRejectedCallbacks = [];

  const settle = (status, result) => {
    if (this.status !== "Pending") return;

    this.status = status;
    this.result = result;

    const callbacks =
      status === "Completed"
        ? this.onFulfilledCallbacks
        : this.onRejectedCallbacks;

    callbacks.forEach((cb) => {
      queueMicrotask(() => {
        cb(result);
      });
    });

    this.onFulfilledCallbacks = [];
    this.onRejectedCallbacks = [];
  };

  const complete = (result) => settle("Completed", result);

  const reject = (error) => settle("Rejected", error);

  try {
    taskFn(complete, reject);
  } catch (err) {
    reject(err);
  }
}

Task.prototype.then = function (onFulfilled, onRejected) {
  if (this.status === "Completed") {
    if (typeof onFulfilled === "function") {
      queueMicrotask(() => {
        onFulfilled(this.result);
      });
    }
  } else if (this.status === "Rejected") {
    if (typeof onRejected === "function") {
      queueMicrotask(() => {
        onRejected(this.result);
      });
    }
  } else {
    if (typeof onFulfilled === "function") {
      this.onFulfilledCallbacks.push(onFulfilled);
    }

    if (typeof onRejected === "function") {
      this.onRejectedCallbacks.push(onRejected);
    }
  }
};

Task.prototype.catch = function (onRejected) {
  return this.then(undefined, onRejected);
};

Task.prototype.getStatus = function () {
  return this.status;
};

Task.prototype.getResult = function () {
  return this.result;
};
