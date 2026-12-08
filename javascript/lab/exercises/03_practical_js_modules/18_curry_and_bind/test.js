const { test } = require('node:test');
const assert = require('node:assert');
const target = process.env.TEST_SOLUTION ? './solution.js' : './starter.js';
const { curry } = require(target);

test('JS-18: curry and Function.prototype.myBind support partial application and new calls', () => {
  const sum3 = (a, b, c) => a + b + c;
  const curriedSum = curry(sum3);
  assert.strictEqual(curriedSum(1)(2)(3), 6);
  assert.strictEqual(curriedSum(1, 2)(3), 6);
  assert.strictEqual(curriedSum(1)(2, 3), 6);

  function greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
  }
  const boundGreet = greet.myBind({ name: 'Kaif' }, 'Hi');
  assert.strictEqual(boundGreet('!'), 'Hi, Kaif!');

  function Point(x, y) {
    this.x = x;
    this.y = y;
  }
  const BoundPoint = Point.myBind({ x: 999 }, 10);
  const pt = new BoundPoint(20);
  assert.strictEqual(pt.x, 10);
  assert.strictEqual(pt.y, 20);
  assert.ok(pt instanceof Point);
});
