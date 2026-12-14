// starter.ts
type EventName = string | symbol;
type Listener = (...args: any[]) => void;
type WrappedListener = Listener & { _original?: Listener };

export class MyEventEmitter {
  private events: Map<EventName, WrappedListener[]>;

  constructor() {
    this.events = new Map();
  }

  on(event: EventName, listener: Listener): this {
    if (typeof listener !== "function")
      throw new Error("listener must be a function");
    if (this.events.has(event)) {
      // `!` = "I checked has() above, so get() is not undefined"
      this.events.get(event)!.push(listener);
    } else {
      this.events.set(event, [listener]);
    }
    return this;
  }

  emit(event: EventName, ...args: unknown[]): boolean {
    if (!this.events.has(event)) {
      return false;
    }
    let listeners = this.events.get(event);
    if (!listeners || listeners.length == 0) {
      this.events.delete(event);
      return false;
    }
    for (const fn of [...listeners]) {
      fn.apply(this, args);
    }
    return true;
  }

  once(event: EventName, listener: Listener): this {
    if (typeof listener !== "function") {
      throw new TypeError("listener must be a function");
    }
    const wrapper: WrappedListener = (...args: unknown[]) => {
      this.off(event, wrapper);
      listener.apply(this, args);
    };
    wrapper._original = listener;
    return this.on(event, wrapper);
  }

  off(event: EventName, listener: Listener): this {
    if (event == undefined) return this;
    if (!this.events.has(event)) {
      return this;
    }
    if (typeof listener !== "function") return this;
    let listeners = this.events.get(event)!;
    if (listeners.length == 0) {
      this.events.delete(event);
      return this;
    }
    let idx = listeners.indexOf(
      (fn: WrappedListener) => fn === listener || listener === fn._original,
    );
    if (idx == -1) return this;
    listeners.splice(idx, 1);
    if (listeners.length === 0) this.events.delete(event);
    return this;
  }

  listenerCount(event: EventName): number {
    if (!this.events.has(event)) return 0;
    return this.events.get(event)!.length;
  }
}
