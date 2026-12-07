function createUserGreeting(name) {
  const user = {
    name,
    greet() {
      return `Hello, ${this.name}`;
    },
  };
  return user;
}

function createCounter() {
  let count = 0;
  function increment() {
    count += 1;
    return count;
  }
  function logDeferred() {
    const snapshot = count;
    return new Promise((resolve) => {
      setTimeout(() => resolve(snapshot), 10);
    });
  }
  return { increment, logDeferred };
}

module.exports = { createUserGreeting, createCounter };
