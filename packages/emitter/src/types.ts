export type Listener<T> = (value: T) => Promise<void> | void;

/**
 * Defines the public, read-only contract for an event emitter.
 * It allows subscribing to an event but not emitting it.
 * @template T The type of the emitted value.
 */
export interface Subscribable<T> {
  readonly listenerCount: number;

  /**
   * Subscribes a listener to this event.
   * @returns A function to unsubscribe the listener.
   */
  subscribe(listener: Listener<T>): Unsubscribable;

  unsubscribe(listener: Listener<T>): boolean;

  clear(): void;
}

/**
 * Describes an object that can be unsubscribed from.
 */
export interface Unsubscribable {
  unsubscribe(): void;
}
