import {describe, expect, it} from 'vitest';
import {AsyncEmitter} from './async-emitter';

describe('Async Emitter', () => {
  it('waits for async listeners before resolving', async () => {
    const emitter = new AsyncEmitter<number>();
    let finished = false;

    emitter.subscribe(async () => {
      await new Promise(resolve => setTimeout(resolve, 10));
      finished = true;
    });

    await emitter.emit(1);

    expect(finished).toBe(true);
  });

  it('waits for several listeners before resolving', async () => {
    const emitter = new AsyncEmitter<number>();
    let count = 0;

    emitter.subscribe(async () => {
      await new Promise(resolve => setTimeout(resolve, 10));
      count++;
    });

    emitter.subscribe(async () => {
      await new Promise(resolve => setTimeout(resolve, 30));
      count++;
    });

    emitter.subscribe(async () => {
      await new Promise(resolve => setTimeout(resolve, 20));
      count++;
    });

    await emitter.emit(1);

    expect(count).toBe(3);
  });
});
