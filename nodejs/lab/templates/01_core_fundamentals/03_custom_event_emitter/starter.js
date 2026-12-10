// starter.js
class MyEventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(event, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("listener must be a function");
    }
    if (this.events.has(event)) {
      let listeners = this.events.get(event);
      listeners.push(listener);
    } else {
      this.events.set(event, [listener]);
    }
    return this;
  }

  emit(event, ...args) {
    let listeners = this.events.get(event);
    if (!listeners || listeners.length == 0) {
      return false;
    } else {
      [...listeners].forEach((fn) => fn.apply(this, args));
      return true;
    }
  }

  once(event, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("listener is not a function");
    }
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    wrapper._original = listener;

    return this.on(event, wrapper);
  }

  off(event, listener) {
    let listeners = this.events.get(event);
    if (!listeners || listeners.length == 0) {
      this.events.delete(event);
      return "no listeners found";
    } else {
      let index = listeners.findIndex(
        (fn) => fn == listener || fn._original == listener,
      );
      listeners.splice(index, 1);
      return this;
    }
  }

  listenerCount(event) {
    if (!this.events.has(event)) {
      throw new TypeError("event does not exist");
    }
    let listeners = this.events.get(event);
    if (!listeners) {
      throw new TypeError("no listeners found");
    }
    return listeners.length;
  }
}

module.exports = { MyEventEmitter };
