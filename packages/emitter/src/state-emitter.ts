import {Emitter} from './emitter';
import {Subscription} from './subscription';

export interface StateEmitterOptions<T> {
  distinct?: boolean;
  compare?: (prev: T, next: T) => boolean;
}

/**
 * An Emitter that stores the last emitted value.
 * New subscribers immediately receive the last value upon subscription.
 */
export class StateEmitter<T> extends Emitter<T> {
  private _lastValue: T | undefined;
  private readonly _distinct: boolean;
  private readonly _compare: (prev: T, next: T) => boolean;

  /**
   * @param initialValue Optional initial value to set.
   * @param options Optional behavior flags.
   */
  constructor(initialValue?: T, options: StateEmitterOptions<T> = {}) {
    super();
    this._lastValue = initialValue ?? undefined;
    this._distinct = options.distinct ?? false;
    this._compare = options.compare ?? Object.is;
  }

  /**
   * Gets the current value synchronously without subscribing.
   */
  get value(): T | undefined {
    return this._lastValue;
  }

  /**
   * Updates the state and notifies all listeners.
   * @param value The new value.
   */
  override emit(value: T): void {
    if (this._distinct && this._lastValue !== undefined && this._compare(this._lastValue, value)) {
      return;
    }

    this._lastValue = value;
    super.emit(value);
  }

  /**
   * Subscribes to the event. If a value exists, the listener is called immediately.
   * @param listener The callback function.
   * @returns A Subscription object.
   */
  override subscribe(listener: (value: T) => void): Subscription {
    const unsubscribe = super.subscribe(listener);

    if (this._lastValue !== undefined) {
      listener(this._lastValue);
    }

    return unsubscribe;
  }

  override clear(): void {
    super.clear();
    this._lastValue = undefined;
  }
}
