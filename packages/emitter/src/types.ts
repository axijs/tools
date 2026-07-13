export type ListenerType<T> = (value: T) => void;


/**
 * Defines the public, read-only contract for an event emitter.
 * It allows subscribing to an event but not emitting it.
 * @template T The type of the emitted value.
 */
export type Subscribable<T> = {
  readonly listenerCount: number;

  /**
   * Subscribes a listener to this event.
   * @returns A function to unsubscribe the listener.
   */
  subscribe(listener: (value: T) => void): Unsubscribable;

  unsubscribe(listener: (value: T) => void): boolean;

  clear(): void;
}

/**
 * Describes an object that can be unsubscribed from.
 */
export interface Unsubscribable {
  unsubscribe(): void;
}
