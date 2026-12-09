function curry(fn) {}

Function.prototype.myBind = function (context, ...boundArgs) {};

module.exports = { curry, myBind: Function.prototype.myBind };
