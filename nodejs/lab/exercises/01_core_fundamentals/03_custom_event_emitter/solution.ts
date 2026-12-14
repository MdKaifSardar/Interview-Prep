// solution.ts
type EventName = string | symbol;
type Listener = (...args: any[]) => void;
type WrappedListener = Listener & { _original?: Listener };

export class MyEventEmitter {
  private _events = new Map<EventName, WrappedListener[]>();

  on(event: EventName, listener: Listener): this {
    if (typeof listener !== 'function') throw new TypeError('Listener must be a function');
    let listeners = this._events.get(event);
    if (!listeners) {
      listeners = [];
      this._events.set(event, listeners);
    }
    listeners.push(listener);
    return this;
  }

  emit(event: EventName, ...args: unknown[]): boolean {
    const listeners = this._events.get(event);
    if (!listeners || listeners.length === 0) return false;
    // Clone array so listeners removing themselves don't affect iteration
    [...listeners].forEach((fn) => fn(...args));
    return true;
  }

  once(event: EventName, listener: Listener): this {
    if (typeof listener !== 'function') throw new TypeError('Listener must be a function');
    const wrapper: WrappedListener = (...args: unknown[]) => {
      this.off(event, wrapper);
      listener(...args);
    };
    wrapper._original = listener;
    return this.on(event, wrapper);
  }

  off(event: EventName, listener: Listener): this {
    const listeners = this._events.get(event);
    if (!listeners) return this;
    const index = listeners.findIndex((fn) => fn === listener || fn._original === listener);
    if (index !== -1) {
      listeners.splice(index, 1);
      if (listeners.length === 0) this._events.delete(event);
    }
    return this;
  }

  listenerCount(event: EventName): number {
    const listeners = this._events.get(event);
    return listeners ? listeners.length : 0;
  }
}
