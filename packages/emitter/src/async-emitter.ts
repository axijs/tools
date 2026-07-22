import {Emitter} from './emitter';

/**
 * An emitter intended for cases where listeners need to finish their work before
 * the next event is handled, such as animations or async side effects.
 * Use with caution when the generation rate of new events can be higher than the
 * time required for a listener to react.
 */
export class AsyncEmitter<T = void> extends Emitter<T> {
  async emit(value: T): Promise<void> {
    const results = Array.from(this.listeners)
      .map(listener => listener(value));

    await Promise.all(results);
  }
}
