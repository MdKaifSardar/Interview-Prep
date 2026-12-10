function curry(fn) {
  return function curried(...args) {
    if (fn.length <= args.length) {
      return fn.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}

Function.prototype.myBind = function (context, ...boundArgs) {
  if (typeof this !== "function") {
    throw new TypeError("target must be a function ");
  }

  const targetFn = this;

  function boundfn(...callArgs) {
    const isCons = this instanceof boundfn;
    return targetFn.apply(isCons ? this : context, boundArgs.concat(callArgs));
  }

  return boundfn;
};

module.exports = { curry, myBind: Function.prototype.myBind };
