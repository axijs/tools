import {ListenerType, Subscribable} from './types';
import {Subscription} from './subscription';

/**
 * A minimal, type-safe event emitter for a single event.
 * It does not manage state, it only manages subscribers and event dispatching.
 * @template T The type of the emitted value.
 */
export class Emitter<T = void> implements Subscribable<T> {
  private listeners: Set<ListenerType<T>> = new Set();

  /**
   * Returns the number of listeners.
   */
  get listenerCount(): number {
    return this.listeners.size;
  }

  /**
   * Subscribes a listener to this event.
   * @returns A Subscription object to manage the unsubscription.
   */
  subscribe(listener: ListenerType<T>): Subscription {
    this.listeners.add(listener);
    return new Subscription(() => this.unsubscribe(listener));
  }

  /**
   * Subscribes a listener that triggers only once and then automatically unsubscribes.
   * @param listener The callback function to execute once.
   * @returns A Subscription object (can be used to cancel before the event fires).
   */
  once(listener: ListenerType<T>): Subscription {
    const wrapper = (value: T) => {
      this.unsubscribe(wrapper);
      listener(value);
    };
    return this.subscribe(wrapper);
  }

  /**
   * Manually unsubscribe by listener.
   * @returns returns true if a listener has been removed, or false if it does not exist.
   */
  unsubscribe(listener: ListenerType<T>): boolean {
    return this.listeners.delete(listener);
  }

  /**
   * Dispatches the event to all subscribed listeners.
   */
  emit(value: T): void {
    this.listeners.forEach(listener => listener(value));
  }

  /**
   * Clears all listeners.
   */
  clear(): void {
    this.listeners.clear();
  }
}

