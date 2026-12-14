// starter.ts
type EventName = string | symbol;
type Listener = (...args: any[]) => void;

export class MyEventEmitter {
  // TODO: store listeners per event, e.g. a Map<EventName, Listener[]>

  on(event: EventName, listener: Listener): this {
    // TODO
    return this;
  }

  emit(event: EventName, ...args: unknown[]): boolean {
    // TODO: return true if listeners ran, false otherwise
    return false;
  }

  once(event: EventName, listener: Listener): this {
    // TODO
    return this;
  }

  off(event: EventName, listener: Listener): this {
    // TODO
    return this;
  }

  listenerCount(event: EventName): number {
    // TODO
    return 0;
  }
}
