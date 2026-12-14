function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function (...nextArgs) {
        return curried.apply(this, args.concat(nextArgs));
      };
    }
  };
}

Function.prototype.myBind = function (context, ...boundArgs) {
  const boundFn = this;
  function wrapper(...callArgs) {
    const isConstructed = this instanceof wrapper;

    return boundFn.apply(
      isConstructed ? this : context,
      boundArgs.concat(callArgs),
    );
  }
  if (boundFn.prototype) {
    wrapper.prototype = Object.create(boundFn.prototype);
  }
  return wrapper;
};

module.exports = { curry, myBind: Function.prototype.myBind };
