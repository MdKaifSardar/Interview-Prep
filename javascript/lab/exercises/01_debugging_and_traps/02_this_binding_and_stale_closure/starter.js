function createUserGreeting(name) {
  const user = {
    name,
    greet() {
      return `Hello, ${this.name}`;
    },
  };
  user.greet = user.greet.bind(user);
  return user;
}

function createCounter() {
  let count = 0;
  function increment() {
    count += 1;
    return count;
  }
  function logDeferred() {
    return new Promise((resolve) => {
      setTimeout(() => resolve(count), 10);
    });
  }
  return { increment, logDeferred };
}

module.exports = { createUserGreeting, createCounter };
