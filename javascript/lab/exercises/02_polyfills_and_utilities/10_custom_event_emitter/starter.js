class EventEmitter {
  constructor() {}

  on(event, listener) {}

  emit(event, ...args) {}

  once(event, listener) {}

  off(event, listener) {}

  listenerCount(event) {}
}

module.exports = { EventEmitter };
