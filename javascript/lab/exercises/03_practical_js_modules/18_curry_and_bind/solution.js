function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}

Function.prototype.myBind = function (context, ...boundArgs) {
  if (typeof this !== 'function') {
    throw new TypeError('myBind must be called on a function');
  }
  const targetFn = this;

  function boundFn(...callArgs) {
    const isConstructed = this instanceof boundFn;
    return targetFn.apply(isConstructed ? this : context, boundArgs.concat(callArgs));
  }

  if (targetFn.prototype) {
    boundFn.prototype = Object.create(targetFn.prototype);
  }

  return boundFn;
};

module.exports = { curry, myBind: Function.prototype.myBind };
